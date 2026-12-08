namespace functions.UserManager.Me;

public sealed record GetUserResponse(string? Name, string[] Roles);