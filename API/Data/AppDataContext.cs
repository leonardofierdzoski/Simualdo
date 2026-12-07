using System;
using API.Models;
using Microsoft.EntityFrameworkCore;

namespace API.Data;

public class AppDataContext : DbContext
{
    public DbSet<Chamado> Chamados { get; set; }

    protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    {
        optionsBuilder.UseSqlite("Data Source=LEONARDO_DA_CRUZ_FIERDZOSKI.db");
    }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Chamado>().HasData(
            new Chamado { Id = 1, Descricao = "Formatar computador", CriadoEm = new DateTime(2026, 12, 1), Status = "Aberto" },
            new Chamado { Id = 2, Descricao = "Trocar tinta da impressora", CriadoEm = new DateTime(2026, 12, 2), Status = "Aberto" },
            new Chamado { Id = 3, Descricao = "Trocar teclado", CriadoEm = new DateTime(2026, 12, 3), Status = "Aberto" }
        );
    }
}