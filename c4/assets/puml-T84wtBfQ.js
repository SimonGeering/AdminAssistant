var e=e=>{switch(e){case`index`:return`@startuml
title "Landscape view"
top to bottom direction

hide stereotype
skinparam ranksep 60
skinparam nodesep 30
skinparam {
  arrowFontSize 10
  defaultTextAlignment center
  wrapWidth 200
  maxMessageSize 100
  shadowing false
}

skinparam person<<User>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam person<<Admin>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AdminAssistantWebApp>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AdminAssistantNativeApp>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AdminAssistantTuiApp>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AdminAssistantPgadmin>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AdminAssistantRedisInsight>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AdminAssistantMessageBusAdminDashboard>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AdminAssistantJobScheduler>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AdminAssistantMigrations>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AdminAssistantApi>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam rectangle<<AdminAssistantKeyCloak>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam database<<AdminAssistantPostgres>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam database<<AdminAssistantCache>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
skinparam queue<<AdminAssistantMessageBus>>{
  BackgroundColor #3b82f6
  FontColor #eff6ff
  BorderColor #2563eb
}
person "==User\\n\\nA user of the system." <<User>> as User
person "==Administrator\\n\\nAn administrator of the system." <<Admin>> as Admin
rectangle "Admin Assistant" <<AdminAssistant>> as AdminAssistant {
  skinparam RectangleBorderColor<<AdminAssistant>> #3b82f6
  skinparam RectangleFontColor<<AdminAssistant>> #3b82f6
  skinparam RectangleBorderStyle<<AdminAssistant>> dashed

  rectangle "==AdminAssistant.Web\\n<size:10>[Blazor Server on .Net 10]</size>\\n\\nModular Web App UI" <<AdminAssistantWebApp>> as AdminAssistantWebApp
  rectangle "==AdminAssistant.AvaloniaApp\\n<size:10>[Avalonia on .Net 10]</size>\\n\\nModular Desktop App UI" <<AdminAssistantNativeApp>> as AdminAssistantNativeApp
  rectangle "==AdminAssistant.Tui\\n<size:10>[Terminal UI on .Net 10]</size>\\n\\nModular Terminal UI" <<AdminAssistantTuiApp>> as AdminAssistantTuiApp
  rectangle "==pgAdmin\\n<size:10>[pgAdmin]</size>\\n\\nDatabase Admin Dashboard" <<AdminAssistantPgadmin>> as AdminAssistantPgadmin
  rectangle "==Redis Insight\\n<size:10>[Redis Insight]</size>\\n\\nRedis Admin Dashboard" <<AdminAssistantRedisInsight>> as AdminAssistantRedisInsight
  rectangle "==RabbitMQ Admin Dashboard\\n<size:10>[RabbitMQ Management Plugin]</size>\\n\\nRabbitMQ Admin Dashboard" <<AdminAssistantMessageBusAdminDashboard>> as AdminAssistantMessageBusAdminDashboard
  rectangle "==AdminAssistant.JobScheduler\\n<size:10>[Hangfire on .Net 10]</size>\\n\\nJob Scheduler" <<AdminAssistantJobScheduler>> as AdminAssistantJobScheduler
  rectangle "==Database Migrations\\n<size:10>[ASP.Net Worker Service on .Net 10]</size>\\n\\nDatabase Migration Service" <<AdminAssistantMigrations>> as AdminAssistantMigrations
  rectangle "==AdminAssistant.Api\\n<size:10>[ASP.Net Web API on .Net 10]</size>\\n\\nModular REST API" <<AdminAssistantApi>> as AdminAssistantApi
  rectangle "==Keycloak\\n<size:10>[Keycloak on Wildfly]</size>\\n\\nIdentity and Access Management Server" <<AdminAssistantKeyCloak>> as AdminAssistantKeyCloak
  database "==PostgreSQL\\n<size:10>[PostgreSQL]</size>\\n\\nDatabase Server" <<AdminAssistantPostgres>> as AdminAssistantPostgres
  database "==Redis\\n<size:10>[Redis]</size>\\n\\nData Cache" <<AdminAssistantCache>> as AdminAssistantCache
  queue "==RabbitMQ\\n<size:10>[RabbitMQ]</size>\\n\\nMessage Bus" <<AdminAssistantMessageBus>> as AdminAssistantMessageBus
}

User .[#8D8D8D,thickness=2].> AdminAssistantWebApp : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>HTTPS]</size>
User .[#8D8D8D,thickness=2].> AdminAssistantNativeApp : <color:#8D8D8D>Uses
User .[#8D8D8D,thickness=2].> AdminAssistantTuiApp : <color:#8D8D8D>Uses
Admin .[#8D8D8D,thickness=2].> AdminAssistantWebApp : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>HTTPS]</size>
Admin .[#8D8D8D,thickness=2].> AdminAssistantPgadmin : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>HTTPS]</size>
Admin .[#8D8D8D,thickness=2].> AdminAssistantRedisInsight : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>HTTPS]</size>
Admin .[#8D8D8D,thickness=2].> AdminAssistantMessageBusAdminDashboard : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>HTTPS]</size>
Admin .[#8D8D8D,thickness=2].> AdminAssistantNativeApp : <color:#8D8D8D>Uses
Admin .[#8D8D8D,thickness=2].> AdminAssistantTuiApp : <color:#8D8D8D>Uses
AdminAssistantWebApp .[#8D8D8D,thickness=2].> AdminAssistantApi : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>HTTPS]</size>
AdminAssistantWebApp .[#8D8D8D,thickness=2].> AdminAssistantKeyCloak : <color:#8D8D8D>IAM\\n<size:8>[<color:#8D8D8D>HTTPS]</size>
AdminAssistantApi .[#8D8D8D,thickness=2].> AdminAssistantKeyCloak : <color:#8D8D8D>OAUTH\\n<size:8>[<color:#8D8D8D>HTTPS]</size>
AdminAssistantApi .[#8D8D8D,thickness=2].> AdminAssistantPostgres : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>Npgsql]</size>
AdminAssistantApi .[#8D8D8D,thickness=2].> AdminAssistantCache : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>Redis]</size>
AdminAssistantApi .[#8D8D8D,thickness=2].> AdminAssistantMessageBus : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>AMQP]</size>
AdminAssistantJobScheduler .[#8D8D8D,thickness=2].> AdminAssistantApi : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>HTTPS]</size>
AdminAssistantNativeApp .[#8D8D8D,thickness=2].> AdminAssistantApi : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>HTTPS]</size>
AdminAssistantTuiApp .[#8D8D8D,thickness=2].> AdminAssistantApi : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>HTTPS]</size>
AdminAssistantJobScheduler .[#8D8D8D,thickness=2].> AdminAssistantKeyCloak : <color:#8D8D8D>OAUTH\\n<size:8>[<color:#8D8D8D>HTTPS]</size>
AdminAssistantNativeApp .[#8D8D8D,thickness=2].> AdminAssistantKeyCloak : <color:#8D8D8D>IAM\\n<size:8>[<color:#8D8D8D>HTTPS]</size>
AdminAssistantTuiApp .[#8D8D8D,thickness=2].> AdminAssistantKeyCloak : <color:#8D8D8D>IAM\\n<size:8>[<color:#8D8D8D>HTTPS]</size>
AdminAssistantJobScheduler .[#8D8D8D,thickness=2].> AdminAssistantPostgres : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>Npgsql]</size>
AdminAssistantPgadmin .[#8D8D8D,thickness=2].> AdminAssistantPostgres : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>Npgsql]</size>
AdminAssistantMigrations .[#8D8D8D,thickness=2].> AdminAssistantPostgres : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>Npgsql]</size>
AdminAssistantRedisInsight .[#8D8D8D,thickness=2].> AdminAssistantCache : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>Redis]</size>
AdminAssistantMessageBusAdminDashboard .[#8D8D8D,thickness=2].> AdminAssistantMessageBus : <color:#8D8D8D>Uses\\n<size:8>[<color:#8D8D8D>AMQP]</size>
@enduml
`;default:throw Error(`Unknown viewId: `+e)}};export{e as pumlSource};