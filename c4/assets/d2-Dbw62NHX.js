var e=e=>{switch(e){case`index`:return`direction: down

"User": {
  label: "User"
  shape: c4-person
}
"Admin": {
  label: "Administrator"
  shape: c4-person
}
"AdminAssistant": {
  label: "Admin Assistant"

  "WebApp": {
    label: "AdminAssistant.Web"
  }
  "NativeApp": {
    label: "AdminAssistant.AvaloniaApp"
  }
  "TuiApp": {
    label: "AdminAssistant.Tui"
  }
  "Pgadmin": {
    label: "pgAdmin"
  }
  "RedisInsight": {
    label: "Redis Insight"
  }
  "MessageBusAdminDashboard": {
    label: "RabbitMQ Admin Dashboard"
  }
  "JobScheduler": {
    label: "AdminAssistant.JobScheduler"
  }
  "Migrations": {
    label: "Database Migrations"
  }
  "Api": {
    label: "AdminAssistant.Api"
  }
  "KeyCloak": {
    label: "Keycloak"
  }
  "Postgres": {
    label: "PostgreSQL"
    shape: stored_data
  }
  "Cache": {
    label: "Redis"
    shape: stored_data
  }
  "MessageBus": {
    label: "RabbitMQ"
    shape: queue
  }
}

"User" -> "AdminAssistant"."WebApp": "Uses"
"User" -> "AdminAssistant"."NativeApp": "Uses"
"User" -> "AdminAssistant"."TuiApp": "Uses"
"Admin" -> "AdminAssistant"."WebApp": "Uses"
"Admin" -> "AdminAssistant"."Pgadmin": "Uses"
"Admin" -> "AdminAssistant"."RedisInsight": "Uses"
"Admin" -> "AdminAssistant"."MessageBusAdminDashboard": "Uses"
"Admin" -> "AdminAssistant"."NativeApp": "Uses"
"Admin" -> "AdminAssistant"."TuiApp": "Uses"
"AdminAssistant"."WebApp" -> "AdminAssistant"."Api": "Uses"
"AdminAssistant"."WebApp" -> "AdminAssistant"."KeyCloak": "IAM"
"AdminAssistant"."Api" -> "AdminAssistant"."KeyCloak": "OAUTH"
"AdminAssistant"."Api" -> "AdminAssistant"."Postgres": "Uses"
"AdminAssistant"."Api" -> "AdminAssistant"."Cache": "Uses"
"AdminAssistant"."Api" -> "AdminAssistant"."MessageBus": "Uses"
"AdminAssistant"."JobScheduler" -> "AdminAssistant"."Api": "Uses"
"AdminAssistant"."NativeApp" -> "AdminAssistant"."Api": "Uses"
"AdminAssistant"."TuiApp" -> "AdminAssistant"."Api": "Uses"
"AdminAssistant"."JobScheduler" -> "AdminAssistant"."KeyCloak": "OAUTH"
"AdminAssistant"."NativeApp" -> "AdminAssistant"."KeyCloak": "IAM"
"AdminAssistant"."TuiApp" -> "AdminAssistant"."KeyCloak": "IAM"
"AdminAssistant"."JobScheduler" -> "AdminAssistant"."Postgres": "Uses"
"AdminAssistant"."Pgadmin" -> "AdminAssistant"."Postgres": "Uses"
"AdminAssistant"."Migrations" -> "AdminAssistant"."Postgres": "Uses"
"AdminAssistant"."RedisInsight" -> "AdminAssistant"."Cache": "Uses"
"AdminAssistant"."MessageBusAdminDashboard" -> "AdminAssistant"."MessageBus": "Uses"
`;default:throw Error(`Unknown viewId: `+e)}};export{e as d2Source};