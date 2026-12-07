using API.Data;
using API.Models;
using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<AppDataContext>();

builder.Services.AddCors(options =>
{
    options.AddPolicy("AcessoTotal", policy =>
    {
        policy
            .AllowAnyOrigin()
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

var app = builder.Build();

app.UseCors("AcessoTotal");

app.MapGet("/", () => "Leonardo da Cruz Fierdzoski");

app.MapGet("/api/chamado/listar", ([FromServices] AppDataContext ctx) =>
{
    List<Chamado> chamados = ctx.Chamados.ToList();
    if (chamados.Count == 0)
    {
        return Results.NotFound("Nenhum chamado encontrado");
    }
    return Results.Ok(chamados);
});

app.MapPost("/api/chamado/cadastrar", ([FromServices] AppDataContext ctx, [FromBody] Chamado chamado) =>
{
    chamado.Status = "Aberto";
    chamado.CriadoEm = DateTime.Now;
    ctx.Chamados.Add(chamado);
    ctx.SaveChanges();
    return Results.Created("", chamado);
});

app.MapPatch("/api/chamado/alterar/{id}", ([FromServices] AppDataContext ctx, [FromRoute] int id) =>
{
    Chamado? chamado = ctx.Chamados.Find(id);
    if (chamado is null)
    {
        return Results.NotFound("Chamado não encontrado");
    }

    if (chamado.Status == "Aberto")
    {
        chamado.Status = "Em atendimento";
    }
    else if (chamado.Status == "Em atendimento")
    {
        chamado.Status = "Resolvido";
    }

    ctx.Chamados.Update(chamado);
    ctx.SaveChanges();
    return Results.Ok(chamado);
});

app.MapGet("/api/chamado/naoresolvidos", ([FromServices] AppDataContext ctx) =>
{
    return Results.Ok(ctx.Chamados
        .Where(c => c.Status == "Aberto" || c.Status == "Em atendimento")
        .ToList());
});

app.MapGet("/api/chamado/resolvidos", ([FromServices] AppDataContext ctx) =>
{
    return Results.Ok(ctx.Chamados
        .Where(c => c.Status == "Resolvido")
        .ToList());
});

app.Run();