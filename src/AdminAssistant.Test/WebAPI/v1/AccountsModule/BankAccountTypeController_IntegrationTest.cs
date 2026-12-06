#pragma warning disable S125 // Sections of code should not be commented out - WIP: remove when this test is reinstated or moved to AdminAssistant.IntegrationTests
// #if DEBUG // quick and dirty fix for #85 category filtering breaking CI Unit Test run.
// #pragma warning disable CA1707 // Identifiers should not contain underscores
// using AdminAssistant.UI.Shared.WebAPIClient.v1;
//
// namespace AdminAssistant.Test.WebAPI.v1.AccountsModule;
//
// [Collection("SequentialDBBackedTests")]
// public sealed class BankAccountType_Get_Should : IntegrationTestBase
// {
//     [Fact]
//     [Trait("Category", "Integration")]
//     public async Task Return_AllBankAccountTypes_Given_NoParameters()
//     {
//         // Arrange
//         await ResetDatabaseAsync();
//
//         // Act
//         var response = await Container.GetRequiredService<IAdminAssistantWebAPIClient>().GetBankAccountTypeAsync(default);
//
//         // Assert
//         response.Should().HaveCount(2);
//         response.Should().ContainSingle(x => x.Description == "Current Account");
//         response.Should().ContainSingle(x => x.Description == "Savings Account");
//     }
// }
// #pragma warning restore CA1707 // Identifiers should not contain underscores
// #endif // quick and dirty fix for #85 category filtering breaking CI Unit Test run.
#pragma warning restore S125
