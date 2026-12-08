using Models.user;
using Microsoft.AspNetCore.Identity;
using data.DbSeeder;
using System.Security.Claims;

namespace functions.UserManager.Me;

public static class GetUserHandler
{

    public static async Task<IResult> GetUserHandle(
        ClaimsPrincipal user
    )
    {
       return TypedResults.Ok(new GetUserResponse(
    user.Identity?.Name,
    user.FindAll(ClaimTypes.Role).Select(c => c.Value).ToArray()));

    }
}