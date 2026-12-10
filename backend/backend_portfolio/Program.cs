using Microsoft.EntityFrameworkCore;
using main.db;
using functions.Endpoint;
using Microsoft.AspNetCore.Identity;
using Models.user;
using data.DbSeeder;
using data.Policies;
using System.Security.Claims;


var builder = WebApplication.CreateBuilder(args);



builder.Services.AddOpenApi();
builder.Services.AddValidation();
builder.Services.AddIdentityApiEndpoints<User>()
.AddRoles<IdentityRole>()
.AddEntityFrameworkStores<PortDB>();


var Admin = "Admin";
var Editor = "Editor";

string[] canEditRoles = [Editor, Admin];
string[] canCreateRoles = [Editor, Admin];
string[] canDeleteRoles = [Editor, Admin];


builder.Services.AddAuthorizationBuilder()
.AddPolicy(Policies.CanEditItem, policy => policy.RequireRole(canEditRoles))
.AddPolicy(Policies.CanCreateItem, policy => policy.RequireRole(canCreateRoles))
.AddPolicy(Policies.CanDeleteItem, policy => policy.RequireRole(canDeleteRoles));

var policyVersion = string.Join(",", canEditRoles) + "|" + string.Join(",", canCreateRoles) + "|" + string.Join(",", canDeleteRoles);


builder.Services.ConfigureApplicationCookie(options =>
{

    options.ExpireTimeSpan = TimeSpan.FromHours(2);
    options.SlidingExpiration = true;
    
    options.Events.OnSigningIn = context =>
    {
        context.Principal?.Identities.First().AddClaim(new Claim("policy_version", policyVersion));
        return Task.CompletedTask;
    };
});

builder.Services.Configure<SecurityStampValidatorOptions>(options =>
{
    options.ValidationInterval = TimeSpan.Zero;


    options.OnRefreshingPrincipal = context =>
{
    var roleInCookie = context.CurrentPrincipal?.FindFirstValue(ClaimTypes.Role);
    var roleInDatabase = context.NewPrincipal?.FindFirstValue(ClaimTypes.Role);
    var policyInCookie = context.CurrentPrincipal?.FindFirstValue("policy_version");

    if (roleInCookie != roleInDatabase ||
        (policyInCookie != policyVersion))
        {
        Console.WriteLine("logged out, because " + policyInCookie + "is in cookie, in policyversion is " + policyVersion);
        context.NewPrincipal = null;
    } else
    {
    Console.WriteLine("success, because " + policyInCookie + "is in cookie, in policyversion is " + policyVersion);
    }

    context.NewPrincipal?.Identities.First().AddClaim(new Claim("policy_version", policyVersion));
    Console.WriteLine("this >" + policyVersion + " shouldve been added to the claim >" + context.NewPrincipal?.Identities.First());
    return Task.CompletedTask;
};
});



builder.Configuration.AddUserSecrets<Program>(optional: true);


var connectionString = builder.Environment.IsEnvironment("Testing")
    ? builder.Configuration.GetConnectionString("TestConnection")
    : builder.Configuration.GetConnectionString("DefaultConnection");

builder.Services.AddDbContext<PortDB>(options =>
    options.UseNpgsql(connectionString));


var app = builder.Build();

app.UseHttpsRedirection();
app.UseAuthentication();

app.UseAuthorization();
if (!app.Environment.IsEnvironment("Testing"))
{
    await DbSeeder.SeedAsync(app.Services);
}
    

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
    app.UseSwaggerUI(options =>
        options.SwaggerEndpoint("/openapi/v1.json", "PortDB"));

}






app.MapAllEndpoints();


app.Run();


public partial class Program { }