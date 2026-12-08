# Database schema

Converted from the old DBML design (`database_type: SQL Server`). One diagram per module, matching the schema-per-module design. The EF Core model is the source of truth; this is the old design for reference and needs checking against it.

## Conventions

- Types are simplified: `int`, `bool`, `datetime`, `string`.
- The comment after a column gives nullability and max length, e.g. `"not null, max 50"`.
- Nullability is shown only where the DBML declared it. Unmarked columns are nullable (the DBML default); primary keys are always not null. Only `Core.Audit` and `Assets.Asset` declare nullability, so for every other table it is effectively undecided.
- `AuditID` is on almost every table and points at `Core.Audit`; it is left out of the diagrams to reduce noise.
- Columns referencing another table carry `FK` only where the DBML declared a `Ref`. `OwnerID` columns have no declared `Ref` to `Core.Owner`, so they show as plain `int`.
- Tables from other modules appear as empty boxes, listed under each diagram.

## Known issues in the DBML

| #  | Where                                         | Issue                                                                       |
|----|-----------------------------------------------|-----------------------------------------------------------------------------|
| 1  | Whole file                                    | `database_type` is SQL Server; the app is now Postgres                      |
| 2  | `Core.UserProfile.MSGraphID`                  | Left over from Microsoft Graph; sign-in is now Keycloak                     |
| 3  | `Core.PersonalDetails.UserProfileID`          | Declared `NVARCHAR(255)`; should be `INT` to match `UserProfile`            |
| 4  | `Core.Audit.ReplacementCost`                  | Looks misplaced (copied from `Assets.Asset`?)                               |
| 5  | `Core.Audit` `*By` columns                    | `NOT NULL`, but their matching `*On` dates are nullable                     |
| 6  | `Accounts.Bank.Name`                          | Type typo `NVRCHAR`                                                         |
| 7  | `Accounts.BankAccountTransactionDocument` ref | Joins `BankAccountTransactionID` to the PK, not to the FK column            |
| 8  | `Accounts.BankAccountTransaction`             | `BankAccountStatementID` has no `Ref` to `BankAccountStatement`             |
| 9  | `Calendar.Appointment.AppointmentD`           | Typo for `AppointmentID`                                                    |
| 10 | `Contacts.Contact.TitleID`                    | No title/salutation lookup table defined                                    |
| 11 | `Food` module                                 | Nav calls it Grocery; several modules have no tables yet                    |
| 12 | Money columns                                 | Stored as `INT` (presumably pence); worth stating explicitly                |

## Core

```mermaid
erDiagram
    Audit {
        int AuditID PK
        bool IsArchived "not null"
        bool IsDeleted "not null"
        datetime CreatedOn "not null"
        string CreatedBy "not null, max 50"
        int ReplacementCost
        datetime UpdatedOn
        string UpdatedBy "not null, max 50"
        datetime ArchivedOn
        string ArchivedBy "not null, max 50"
        datetime DeletedOn
        string DeletedBy "not null, max 50"
    }
    Owner {
        int OwnerID PK
        int CompanyID FK
        int PersonalDetailsID FK
    }
    Company {
        int CompanyID PK
        int UserProfileID FK
        string Name "max 50"
        string CompanyNumber "max 50"
        string VATNumber "max 50"
        datetime DateOfIncorporation
    }
    UserProfile {
        int UserProfileID PK
        string SignOn "max 50"
        string MSGraphID "max 50"
    }
    Permission {
        int PermissionID PK
        string PermissionKey "max 20"
    }
    PersonalDetails {
        int PersonalDetailsID PK
        string UserProfileID FK "max 255"
    }
    UserProfileSetting {
        int UserProfileSettingID PK
        int UserProfileID FK
        int SettingID FK
    }
    UserProfilePermission {
        int UserProfilePermissionID PK
        int UserProfileID FK
        int PermissionID FK
    }
    Setting {
        int SettingID PK
        string SettingKey "max 20"
    }
    Currency {
        int CurrencyID PK
        bool IsDeprecated
        string Symbol "max 3"
        string DecimalFormat "max 5"
    }
    Company ||--o{ Owner : "CompanyID"
    UserProfile ||--o{ PersonalDetails : "UserProfileID"
    UserProfile ||--o{ UserProfilePermission : "UserProfileID"
    UserProfile ||--o{ Company : "UserProfileID"
    UserProfile ||--o{ UserProfileSetting : "UserProfileID"
    Permission ||--o{ UserProfilePermission : "PermissionID"
    PersonalDetails ||--o{ Owner : "PersonalDetailsID"
    Setting ||--o{ UserProfileSetting : "SettingID"
    Currency ||--o{ BankAccount : "CurrencyID"
    Currency ||--o{ BankAccountTransaction : "CurrencyID"
```

Other modules shown: BankAccount (Accounts), BankAccountTransaction (Accounts).

## Accounts

```mermaid
erDiagram
    Bank {
        int BankID PK
        string Name "max 50"
    }
    BankAccountType {
        int BankAccountTypeID PK
        bool IsDeprecated
        string Description "max 255"
        bool AllowPersonal
        bool AllowCompany
    }
    BankAccount {
        int BankAccountID PK
        int OwnerID
        int BankID FK
        int BankAccountTypeID FK
        int CurrencyID FK
        string AccountName "max 50"
        int OpeningBalance
        int CurrentBalance
        datetime OpenedOn
        bool IsBudgeted
    }
    BankAccountTransaction {
        int BankAccountTransactionID PK
        int BankAccountID FK
        int PayeeID FK
        int CurrencyID FK
        int BankAccountTransactionTypeID FK
        int BankAccountStatementID
        int BankAccountStatementNumber
        bool IsReconciled
        datetime TransactionDate
        int Credit
        int Debit
        string Description "max 255"
        string Notes "max 4000"
    }
    Payee {
        int PayeeID PK
        string Name "max 255"
    }
    PayeeContact {
        int PayeeContactID PK
        int PayeeID FK
        int ContactID FK
        bool IsPrimaryContact
    }
    BankAccountTransactionType {
        int BankAccountTransactionTypeID PK
        bool IsDeprecated
        string Description "max 255"
    }
    BankAccountTransactionDocument {
        int BankAccountTransactionDocumentID PK,FK
        int BankAccountTransactionID
        int DocumentID FK
    }
    BankAccountStatement {
        int BankAccountStatementID PK
        int DocumentID FK
        datetime StatementDate
        bool IsReconciled
        datetime StartDate
        datetime EndDate
        int OpeningBalance
        int ClosingBalance
        int TotalPaymentsIn
        int TotalPaymentsOut
    }
    Currency ||--o{ BankAccount : "CurrencyID"
    Currency ||--o{ BankAccountTransaction : "CurrencyID"
    Bank ||--o{ BankAccount : "BankID"
    BankAccountType ||--o{ BankAccount : "BankAccountTypeID"
    BankAccount ||--o{ BankAccountTransaction : "BankAccountID"
    Payee ||--o{ BankAccountTransaction : "PayeeID"
    Payee ||--o{ PayeeContact : "PayeeID"
    BankAccountTransactionType ||--o{ BankAccountTransaction : "BankAccountTransactionTypeID"
    BankAccountTransaction ||--o{ BankAccountTransactionDocument : "BankAccountTransactionDocumentID"
    Contact ||--o{ PayeeContact : "ContactID"
    Document ||--o{ BankAccountStatement : "DocumentID"
    Document ||--o{ BankAccountTransactionDocument : "DocumentID"
```

Other modules shown: Contact (Contacts), Currency (Core), Document (Documents).

## Calendar

```mermaid
erDiagram
    Appointment {
        int AppointmentD PK
        int OwnerID
    }
```

## Contacts

```mermaid
erDiagram
    Contact {
        int ContactID PK
        int OwnerID
        int TitleID
        string FirstName "max 50"
        string LastName "max 50"
        datetime DateOfBirth
    }
    ContactAddress {
        int ContactAddressID PK
        int AddressID FK
        int ContactID FK
    }
    Address {
        int AddressID PK
    }
    Contact ||--o{ ContactAddress : "ContactID"
    Contact ||--o{ PayeeContact : "ContactID"
    Address ||--o{ ContactAddress : "AddressID"
```

Other modules shown: PayeeContact (Accounts).

## Tasks

```mermaid
erDiagram
    Task {
        int TaskID PK
        int OwnerID
    }
```

## Assets

```mermaid
erDiagram
    Asset {
        int AssetID PK
        int ManufacturerID FK "null"
        int OwnerID "not null"
        int PurchasePrice
        int DepreciatedValue
        int ReplacementCost
    }
    Manufacturer {
        int ManufacturerID PK
        string ManufacturerName "max 50"
    }
    Manufacturer ||--o{ Asset : "ManufacturerID"
```

## Billing

```mermaid
erDiagram
    Invoice {
        int InvoiceID PK
        int OwnerID
    }
    Supplier {
        int SupplierID PK
        string SupplierName "max 50"
    }
    Client {
        int ClientID PK
        string ClientName "max 50"
    }
```

## Budget

```mermaid
erDiagram
    BudgetEntry {
        int BudgetEntryID PK
        int BudgetID FK
    }
    Budget {
        int BudgetID PK
        int OwnerID
        string BudgetName "max 50"
    }
    Budget ||--o{ BudgetEntry : "BudgetID"
```

## Documents

```mermaid
erDiagram
    Document {
        int DocumentID PK
        int OwnerID
        string URI "max 255"
    }
    Document ||--o{ BankAccountStatement : "DocumentID"
    Document ||--o{ BankAccountTransactionDocument : "DocumentID"
```

Other modules shown: BankAccountStatement (Accounts), BankAccountTransactionDocument (Accounts).

## Food

```mermaid
erDiagram
    Produce {
        int ProduceID PK
        int OwnerID
        string URI "max 255"
    }
    MealPlan {
        int MealPlanID PK
        int OwnerID
    }
```
