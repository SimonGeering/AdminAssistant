var e=e=>{switch(e){case`index`:return`digraph {
    graph [TBbalance=min,
        bgcolor=transparent,
        compound=true,
        fontname=Arial,
        fontsize=20,
        labeljust=l,
        labelloc=t,
        layout=dot,
        likec4_viewId=index,
        nodesep=1.528,
        outputorder=nodesfirst,
        pad=0.209,
        rankdir=TB,
        ranksep=1.667,
        splines=spline
    ];
    node [color="#2563eb",
        fillcolor="#3b82f6",
        fontcolor="#eff6ff",
        fontname=Arial,
        label="\\N",
        penwidth=0,
        shape=rect,
        style=filled
    ];
    edge [arrowsize=0.75,
        color="#8D8D8D",
        fontcolor="#C9C9C9",
        fontname=Arial,
        fontsize=14,
        penwidth=2,
        style=""
    ];
    subgraph cluster_adminassistant {
        graph [color="#1b3d88",
            fillcolor="#194b9e",
            label=<<FONT POINT-SIZE="11" COLOR="#bfdbfeb3"><B>ADMIN ASSISTANT</B></FONT>>,
            likec4_depth=1,
            likec4_id=adminAssistant,
            likec4_level=0,
            margin=40,
            style=filled
        ];
        webapp [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AdminAssistant.Web</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Blazor Server on .Net 10</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Modular Web App UI</FONT></TD></TR></TABLE>>,
            likec4_id="adminAssistant.webApp",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        nativeapp [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AdminAssistant.AvaloniaApp</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Avalonia on .Net 10</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Modular Desktop App UI</FONT></TD></TR></TABLE>>,
            likec4_id="adminAssistant.nativeApp",
            likec4_level=1,
            margin="0.278,0.223",
            width=4.445];
        tuiapp [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AdminAssistant.Tui</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Terminal UI on .Net 10</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Modular Terminal UI</FONT></TD></TR></TABLE>>,
            likec4_id="adminAssistant.tuiApp",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        pgadmin [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">pgAdmin</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">pgAdmin</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Database Admin Dashboard</FONT></TD></TR></TABLE>>,
            likec4_id="adminAssistant.pgadmin",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        redisinsight [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Redis Insight</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Redis Insight</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Redis Admin Dashboard</FONT></TD></TR></TABLE>>,
            likec4_id="adminAssistant.redisInsight",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        messagebusadmindashboard [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">RabbitMQ Admin Dashboard</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">RabbitMQ Management Plugin</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">RabbitMQ Admin Dashboard</FONT></TD></TR></TABLE>>,
            likec4_id="adminAssistant.messageBusAdminDashboard",
            likec4_level=1,
            margin="0.278,0.306",
            width=4.445];
        jobscheduler [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AdminAssistant.JobScheduler</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Hangfire on .Net 10</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Job Scheduler</FONT></TD></TR></TABLE>>,
            likec4_id="adminAssistant.jobScheduler",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        migrations [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Database Migrations</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">ASP.Net Worker Service on .Net 10</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Database Migration Service</FONT></TD></TR></TABLE>>,
            likec4_id="adminAssistant.migrations",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        api [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">AdminAssistant.Api</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">ASP.Net Web API on .Net 10</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Modular REST API</FONT></TD></TR></TABLE>>,
            likec4_id="adminAssistant.api",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        keycloak [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Keycloak</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Keycloak on Wildfly</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Identity and Access Management Server</FONT></TD></TR></TABLE>>,
            likec4_id="adminAssistant.keyCloak",
            likec4_level=1,
            margin="0.223,0.223",
            width=4.445];
        postgres [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">PostgreSQL</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">PostgreSQL</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Database Server</FONT></TD></TR></TABLE>>,
            likec4_id="adminAssistant.postgres",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
        cache [fixedsize=true,
            height=2.5,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Redis</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">Redis</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Data Cache</FONT></TD></TR></TABLE>>,
            likec4_id="adminAssistant.cache",
            likec4_level=1,
            margin="0.223,0",
            penwidth=2,
            shape=cylinder,
            width=4.445];
        messagebus [fixedsize=true,
            height=2.389,
            label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">RabbitMQ</FONT></TD></TR><TR><TD><FONT POINT-SIZE="13" COLOR="#bfdbfe">RabbitMQ</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">Message Bus</FONT></TD></TR></TABLE>>,
            likec4_id="adminAssistant.messageBus",
            likec4_level=1,
            margin="0.278,0.223",
            width=4.445];
    }
    user [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">User</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">A user of the system.</FONT></TD></TR></TABLE>>,
        likec4_id=user,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    user -> webapp [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="58" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ HTTPS ]</FONT></TD></TR></TABLE>>,
        likec4_id="3vjoqn",
        style=dashed];
    user -> nativeapp [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="43" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR></TABLE>>,
        likec4_id="8gtvgu",
        style=dashed];
    user -> tuiapp [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="43" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR></TABLE>>,
        likec4_id="7xh0yv",
        style=dashed];
    admin [fixedsize=true,
        height=2.5,
        label=<<TABLE BORDER="0" CELLPADDING="0" CELLSPACING="4"><TR><TD><FONT POINT-SIZE="20">Administrator</FONT></TD></TR><TR><TD><FONT POINT-SIZE="15" COLOR="#bfdbfe">An administrator of the system.</FONT></TD></TR></TABLE>>,
        likec4_id=admin,
        likec4_level=0,
        margin="0.223,0.223",
        width=4.445];
    admin -> webapp [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="58" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ HTTPS ]</FONT></TD></TR></TABLE>>,
        likec4_id=t5sh0h,
        style=dashed];
    admin -> nativeapp [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="43" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR></TABLE>>,
        likec4_id="2ww3rk",
        style=dashed];
    admin -> tuiapp [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="43" HEIGHT="25" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR></TABLE>>,
        likec4_id=q8y7ax,
        style=dashed];
    admin -> pgadmin [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="58" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ HTTPS ]</FONT></TD></TR></TABLE>>,
        likec4_id="1wwr0js",
        style=dashed];
    admin -> redisinsight [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="58" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ HTTPS ]</FONT></TD></TR></TABLE>>,
        likec4_id=edq9b3,
        style=dashed];
    admin -> messagebusadmindashboard [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="58" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ HTTPS ]</FONT></TD></TR></TABLE>>,
        likec4_id="4dfdis",
        style=dashed];
    webapp -> api [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="58" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ HTTPS ]</FONT></TD></TR></TABLE>>,
        likec4_id=kbeubn,
        style=dashed,
        weight=2];
    webapp -> keycloak [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="58" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">IAM</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ HTTPS ]</FONT></TD></TR></TABLE>>,
        likec4_id="13ex2bq",
        style=dashed,
        weight=2];
    nativeapp -> api [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="58" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ HTTPS ]</FONT></TD></TR></TABLE>>,
        likec4_id="9r1yb6",
        style=dashed,
        weight=2];
    nativeapp -> keycloak [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="58" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">IAM</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ HTTPS ]</FONT></TD></TR></TABLE>>,
        likec4_id=nbz6s7,
        style=dashed,
        weight=2];
    tuiapp -> api [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="58" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ HTTPS ]</FONT></TD></TR></TABLE>>,
        likec4_id="11zqst7",
        style=dashed,
        weight=2];
    tuiapp -> keycloak [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="58" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">IAM</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ HTTPS ]</FONT></TD></TR></TABLE>>,
        likec4_id="1avh332",
        style=dashed,
        weight=2];
    pgadmin -> postgres [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="59" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ Npgsql ]</FONT></TD></TR></TABLE>>,
        likec4_id="12wmuuh",
        style=dashed,
        weight=2];
    redisinsight -> cache [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="52" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ Redis ]</FONT></TD></TR></TABLE>>,
        likec4_id="14atemh",
        style=dashed,
        weight=2];
    messagebusadmindashboard -> messagebus [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="55" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ AMQP ]</FONT></TD></TR></TABLE>>,
        likec4_id="1lfhzk1",
        style=dashed,
        weight=2];
    jobscheduler -> api [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="58" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ HTTPS ]</FONT></TD></TR></TABLE>>,
        likec4_id="1n6n5du",
        style=dashed];
    jobscheduler -> keycloak [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="58" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">OAUTH</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ HTTPS ]</FONT></TD></TR></TABLE>>,
        likec4_id=gqd6ef,
        style=dashed];
    jobscheduler -> postgres [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="59" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ Npgsql ]</FONT></TD></TR></TABLE>>,
        likec4_id=nf1ikh,
        style=dashed];
    migrations -> postgres [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="59" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ Npgsql ]</FONT></TD></TR></TABLE>>,
        likec4_id=u0ibe6,
        minlen=1,
        style=dashed];
    api -> keycloak [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="58" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">OAUTH</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ HTTPS ]</FONT></TD></TR></TABLE>>,
        likec4_id="151ovpr",
        style=dashed];
    api -> postgres [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="59" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ Npgsql ]</FONT></TD></TR></TABLE>>,
        likec4_id="1nxy6sp",
        style=dashed];
    api -> cache [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="52" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ Redis ]</FONT></TD></TR></TABLE>>,
        likec4_id=kilu3i,
        style=dashed];
    api -> messagebus [arrowhead=normal,
        label=<<TABLE FIXEDSIZE="TRUE" WIDTH="55" HEIGHT="38" BORDER="0" CELLPADDING="0" CELLSPACING="0" BGCOLOR="#18191BA0"><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="14">Uses</FONT></TD></TR><TR><TD ALIGN="TEXT" BALIGN="LEFT"><FONT POINT-SIZE="11">[ AMQP ]</FONT></TD></TR></TABLE>>,
        likec4_id="1ic65wd",
        style=dashed];
}
`;default:throw Error(`Unknown viewId: `+e)}},t=e=>{switch(e){case`index`:return`<?xml version="1.0" encoding="UTF-8" standalone="no"?>
<!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN"
 "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">
<!-- Generated by graphviz version 16.1.0 (0)
 -->
<!-- Pages: 1 -->
<svg width="3456pt" height="1281pt"
 viewBox="0.00 0.00 3456.00 1281.00" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<g id="graph0" class="graph" transform="scale(1 1) rotate(0) translate(15.05 1266.25)">
<g id="clust1" class="cluster">
<title>cluster_adminassistant</title>
<polygon fill="#194b9e" stroke="#1b3d88" points="8,-8 8,-965.2 3418,-965.2 3418,-8 8,-8"/>
<text xml:space="preserve" text-anchor="start" x="16" y="-952.3" font-family="Arial" font-weight="bold" font-size="11.00" fill="#bfdbfe" fill-opacity="0.701961">ADMIN ASSISTANT</text>
</g>
<!-- webapp -->
<g id="node1" class="node">
<title>webapp</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1658.02,-904 1337.98,-904 1337.98,-724 1658.02,-724 1658.02,-904"/>
<text xml:space="preserve" text-anchor="start" x="1405.74" y="-826.8" font-family="Arial" font-size="20.00" fill="#eff6ff">AdminAssistant.Web</text>
<text xml:space="preserve" text-anchor="start" x="1426.83" y="-805.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Blazor Server on .Net 10</text>
<text xml:space="preserve" text-anchor="start" x="1428.39" y="-784.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Modular Web App UI</text>
</g>
<!-- nativeapp -->
<g id="node2" class="node">
<title>nativeapp</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="798.02,-904 477.98,-904 477.98,-724 798.02,-724 798.02,-904"/>
<text xml:space="preserve" text-anchor="start" x="510.15" y="-826.8" font-family="Arial" font-size="20.00" fill="#eff6ff">AdminAssistant.AvaloniaApp</text>
<text xml:space="preserve" text-anchor="start" x="581.27" y="-805.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Avalonia on .Net 10</text>
<text xml:space="preserve" text-anchor="start" x="556.29" y="-784.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Modular Desktop App UI</text>
</g>
<!-- tuiapp -->
<g id="node3" class="node">
<title>tuiapp</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1228.02,-904 907.98,-904 907.98,-724 1228.02,-724 1228.02,-904"/>
<text xml:space="preserve" text-anchor="start" x="982.41" y="-826.8" font-family="Arial" font-size="20.00" fill="#eff6ff">AdminAssistant.Tui</text>
<text xml:space="preserve" text-anchor="start" x="1002.61" y="-805.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Terminal UI on .Net 10</text>
<text xml:space="preserve" text-anchor="start" x="1000.06" y="-784.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Modular Terminal UI</text>
</g>
<!-- pgadmin -->
<g id="node4" class="node">
<title>pgadmin</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2948.02,-904 2627.98,-904 2627.98,-724 2948.02,-724 2948.02,-904"/>
<text xml:space="preserve" text-anchor="start" x="2748.53" y="-826.8" font-family="Arial" font-size="20.00" fill="#eff6ff">pgAdmin</text>
<text xml:space="preserve" text-anchor="start" x="2762.35" y="-805.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">pgAdmin</text>
<text xml:space="preserve" text-anchor="start" x="2693.78" y="-784.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Database Admin Dashboard</text>
</g>
<!-- redisinsight -->
<g id="node5" class="node">
<title>redisinsight</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="368.02,-904 47.98,-904 47.98,-724 368.02,-724 368.02,-904"/>
<text xml:space="preserve" text-anchor="start" x="150.19" y="-826.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Redis Insight</text>
<text xml:space="preserve" text-anchor="start" x="170.43" y="-805.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Redis Insight</text>
<text xml:space="preserve" text-anchor="start" x="126.71" y="-784.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Redis Admin Dashboard</text>
</g>
<!-- messagebusadmindashboard -->
<g id="node6" class="node">
<title>messagebusadmindashboard</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2518.02,-904 2197.98,-904 2197.98,-724 2518.02,-724 2518.02,-904"/>
<text xml:space="preserve" text-anchor="start" x="2230.16" y="-826.8" font-family="Arial" font-size="20.00" fill="#eff6ff">RabbitMQ Admin Dashboard</text>
<text xml:space="preserve" text-anchor="start" x="2269.12" y="-805.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">RabbitMQ Management Plugin</text>
<text xml:space="preserve" text-anchor="start" x="2262.12" y="-784.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">RabbitMQ Admin Dashboard</text>
</g>
<!-- jobscheduler -->
<g id="node7" class="node">
<title>jobscheduler</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2088.02,-904 1767.98,-904 1767.98,-724 2088.02,-724 2088.02,-904"/>
<text xml:space="preserve" text-anchor="start" x="1795.15" y="-826.8" font-family="Arial" font-size="20.00" fill="#eff6ff">AdminAssistant.JobScheduler</text>
<text xml:space="preserve" text-anchor="start" x="1871.63" y="-805.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Hangfire on .Net 10</text>
<text xml:space="preserve" text-anchor="start" x="1880.05" y="-784.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Job Scheduler</text>
</g>
<!-- migrations -->
<g id="node8" class="node">
<title>migrations</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="3378.02,-904 3057.98,-904 3057.98,-724 3378.02,-724 3378.02,-904"/>
<text xml:space="preserve" text-anchor="start" x="3126.29" y="-826.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Database Migrations</text>
<text xml:space="preserve" text-anchor="start" x="3115.04" y="-805.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">ASP.Net Worker Service on .Net 10</text>
<text xml:space="preserve" text-anchor="start" x="3125.87" y="-784.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Database Migration Service</text>
</g>
<!-- api -->
<g id="node9" class="node">
<title>api</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1303.02,-566 982.98,-566 982.98,-386 1303.02,-386 1303.02,-566"/>
<text xml:space="preserve" text-anchor="start" x="1056.85" y="-488.8" font-family="Arial" font-size="20.00" fill="#eff6ff">AdminAssistant.Api</text>
<text xml:space="preserve" text-anchor="start" x="1058.82" y="-467.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">ASP.Net Web API on .Net 10</text>
<text xml:space="preserve" text-anchor="start" x="1079.65" y="-446.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Modular REST API</text>
</g>
<!-- keycloak -->
<g id="node10" class="node">
<title>keycloak</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1086.02,-228 765.98,-228 765.98,-48 1086.02,-48 1086.02,-228"/>
<text xml:space="preserve" text-anchor="start" x="885.42" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Keycloak</text>
<text xml:space="preserve" text-anchor="start" x="869.65" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Keycloak on Wildfly</text>
<text xml:space="preserve" text-anchor="start" x="790.93" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Identity and Access Management Server</text>
</g>
<!-- postgres -->
<g id="node11" class="node">
<title>postgres</title>
<path fill="#3b82f6" stroke="#2563eb" stroke-width="2" d="M2948.02,-211.64C2948.02,-220.67 2876.3,-228 2788,-228 2699.7,-228 2627.98,-220.67 2627.98,-211.64 2627.98,-211.64 2627.98,-64.36 2627.98,-64.36 2627.98,-55.33 2699.7,-48 2788,-48 2876.3,-48 2948.02,-55.33 2948.02,-64.36 2948.02,-64.36 2948.02,-211.64 2948.02,-211.64"/>
<path fill="none" stroke="#2563eb" stroke-width="2" d="M2948.02,-211.64C2948.02,-202.61 2876.3,-195.27 2788,-195.27 2699.7,-195.27 2627.98,-202.61 2627.98,-211.64"/>
<text xml:space="preserve" text-anchor="start" x="2733.53" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">PostgreSQL</text>
<text xml:space="preserve" text-anchor="start" x="2752.59" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">PostgreSQL</text>
<text xml:space="preserve" text-anchor="start" x="2731.72" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Database Server</text>
</g>
<!-- cache -->
<g id="node12" class="node">
<title>cache</title>
<path fill="#3b82f6" stroke="#2563eb" stroke-width="2" d="M368.02,-211.64C368.02,-220.67 296.3,-228 208,-228 119.7,-228 47.98,-220.67 47.98,-211.64 47.98,-211.64 47.98,-64.36 47.98,-64.36 47.98,-55.33 119.7,-48 208,-48 296.3,-48 368.02,-55.33 368.02,-64.36 368.02,-64.36 368.02,-211.64 368.02,-211.64"/>
<path fill="none" stroke="#2563eb" stroke-width="2" d="M368.02,-211.64C368.02,-202.61 296.3,-195.27 208,-195.27 119.7,-195.27 47.98,-202.61 47.98,-211.64"/>
<text xml:space="preserve" text-anchor="start" x="182.43" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">Redis</text>
<text xml:space="preserve" text-anchor="start" x="191.38" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">Redis</text>
<text xml:space="preserve" text-anchor="start" x="168.39" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Data Cache</text>
</g>
<!-- messagebus -->
<g id="node13" class="node">
<title>messagebus</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="2518.02,-224 2197.98,-224 2197.98,-52 2518.02,-52 2518.02,-224"/>
<text xml:space="preserve" text-anchor="start" x="2312.99" y="-150.8" font-family="Arial" font-size="20.00" fill="#eff6ff">RabbitMQ</text>
<text xml:space="preserve" text-anchor="start" x="2328.74" y="-129.8" font-family="Arial" font-size="13.00" fill="#bfdbfe">RabbitMQ</text>
<text xml:space="preserve" text-anchor="start" x="2312.56" y="-108.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">Message Bus</text>
</g>
<!-- user -->
<g id="node14" class="node">
<title>user</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1169.02,-1251.2 848.98,-1251.2 848.98,-1071.2 1169.02,-1071.2 1169.02,-1251.2"/>
<text xml:space="preserve" text-anchor="start" x="987.89" y="-1164.2" font-family="Arial" font-size="20.00" fill="#eff6ff">User</text>
<text xml:space="preserve" text-anchor="start" x="938.56" y="-1141.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">A user of the system.</text>
</g>
<!-- admin -->
<g id="node15" class="node">
<title>admin</title>
<polygon fill="#3b82f6" stroke="#2563eb" stroke-width="0" points="1628.02,-1251.2 1307.98,-1251.2 1307.98,-1071.2 1628.02,-1071.2 1628.02,-1251.2"/>
<text xml:space="preserve" text-anchor="start" x="1409.09" y="-1164.2" font-family="Arial" font-size="20.00" fill="#eff6ff">Administrator</text>
<text xml:space="preserve" text-anchor="start" x="1364.63" y="-1141.2" font-family="Arial" font-size="15.00" fill="#bfdbfe">An administrator of the system.</text>
</g>
<!-- webapp&#45;&gt;api -->
<g id="edge10" class="edge">
<title>webapp&#45;&gt;api</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1338.24,-725.13C1311.57,-706.8 1285.35,-686.23 1263,-664 1236.75,-637.89 1213.32,-605.08 1194.28,-574.25"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1196.74,-573.25 1190.6,-568.2 1192.25,-575.98 1196.74,-573.25"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1263,-626 1263,-664 1321,-664 1321,-626 1263,-626"/>
<text xml:space="preserve" text-anchor="start" x="1263" y="-650" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="1263" y="-636.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ HTTPS ]</text>
</g>
<!-- webapp&#45;&gt;keycloak -->
<g id="edge11" class="edge">
<title>webapp&#45;&gt;keycloak</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1532.87,-724.44C1571.27,-610.73 1615.57,-413.17 1518,-288 1466.4,-221.8 1252.01,-180.48 1096.04,-158.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1096.64,-156.03 1088.85,-157.59 1095.92,-161.23 1096.64,-156.03"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1576.99,-457 1576.99,-495 1634.99,-495 1634.99,-457 1576.99,-457"/>
<text xml:space="preserve" text-anchor="start" x="1576.99" y="-481" font-family="Arial" font-size="14.00" fill="#c9c9c9">IAM</text>
<text xml:space="preserve" text-anchor="start" x="1576.99" y="-467.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ HTTPS ]</text>
</g>
<!-- nativeapp&#45;&gt;api -->
<g id="edge12" class="edge">
<title>nativeapp&#45;&gt;api</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M771.67,-724.06C842.29,-677.07 928.98,-619.4 1000.83,-571.59"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1002.21,-573.83 1007,-567.49 999.3,-569.46 1002.21,-573.83"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="905.64,-626 905.64,-664 963.64,-664 963.64,-626 905.64,-626"/>
<text xml:space="preserve" text-anchor="start" x="905.64" y="-650" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="905.64" y="-636.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ HTTPS ]</text>
</g>
<!-- nativeapp&#45;&gt;keycloak -->
<g id="edge13" class="edge">
<title>nativeapp&#45;&gt;keycloak</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M644.61,-724.12C653.98,-634.98 676.18,-495.58 728,-386 753.71,-331.63 793.63,-278.6 830.9,-235.71"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="832.85,-237.46 835.83,-230.1 828.91,-234 832.85,-237.46"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="728,-457 728,-495 786,-495 786,-457 728,-457"/>
<text xml:space="preserve" text-anchor="start" x="728" y="-481" font-family="Arial" font-size="14.00" fill="#c9c9c9">IAM</text>
<text xml:space="preserve" text-anchor="start" x="728" y="-467.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ HTTPS ]</text>
</g>
<!-- tuiapp&#45;&gt;api -->
<g id="edge14" class="edge">
<title>tuiapp&#45;&gt;api</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1073.65,-724.28C1076.78,-692.95 1081.6,-657.65 1089,-626 1092.88,-609.43 1098.03,-592.16 1103.62,-575.51"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1106.03,-576.6 1105.98,-568.65 1101.06,-574.89 1106.03,-576.6"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1089,-626 1089,-664 1147,-664 1147,-626 1089,-626"/>
<text xml:space="preserve" text-anchor="start" x="1089" y="-650" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="1089" y="-636.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ HTTPS ]</text>
</g>
<!-- tuiapp&#45;&gt;keycloak -->
<g id="edge15" class="edge">
<title>tuiapp&#45;&gt;keycloak</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M908.18,-733.27C883.96,-714 862.32,-691 848,-664 776.14,-528.55 830.66,-347.37 877.62,-237.14"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="879.94,-238.39 880.5,-230.46 875.12,-236.31 879.94,-238.39"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="827.7,-457 827.7,-495 885.7,-495 885.7,-457 827.7,-457"/>
<text xml:space="preserve" text-anchor="start" x="827.7" y="-481" font-family="Arial" font-size="14.00" fill="#c9c9c9">IAM</text>
<text xml:space="preserve" text-anchor="start" x="827.7" y="-467.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ HTTPS ]</text>
</g>
<!-- pgadmin&#45;&gt;postgres -->
<g id="edge16" class="edge">
<title>pgadmin&#45;&gt;postgres</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2788,-724.19C2788,-598.81 2788,-370.58 2788,-239.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2790.63,-239.34 2788,-231.84 2785.38,-239.34 2790.63,-239.34"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2788,-457 2788,-495 2847,-495 2847,-457 2788,-457"/>
<text xml:space="preserve" text-anchor="start" x="2788" y="-481" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="2788" y="-467.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ Npgsql ]</text>
</g>
<!-- redisinsight&#45;&gt;cache -->
<g id="edge17" class="edge">
<title>redisinsight&#45;&gt;cache</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M208,-724.19C208,-598.81 208,-370.58 208,-239.26"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="210.63,-239.34 208,-231.84 205.38,-239.34 210.63,-239.34"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="208,-457 208,-495 260,-495 260,-457 208,-457"/>
<text xml:space="preserve" text-anchor="start" x="208" y="-481" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="208" y="-467.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ Redis ]</text>
</g>
<!-- messagebusadmindashboard&#45;&gt;messagebus -->
<g id="edge18" class="edge">
<title>messagebusadmindashboard&#45;&gt;messagebus</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M2358,-724.19C2358,-597.16 2358,-364.55 2358,-234.12"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2360.63,-234.28 2358,-226.78 2355.38,-234.28 2360.63,-234.28"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2358,-457 2358,-495 2413,-495 2413,-457 2358,-457"/>
<text xml:space="preserve" text-anchor="start" x="2358" y="-481" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="2358" y="-467.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ AMQP ]</text>
</g>
<!-- jobscheduler&#45;&gt;api -->
<g id="edge19" class="edge">
<title>jobscheduler&#45;&gt;api</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1768.2,-744.6C1635.66,-687.87 1447.72,-607.43 1312.55,-549.57"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1313.63,-547.18 1305.7,-546.64 1311.56,-552 1313.63,-547.18"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1559.04,-626 1559.04,-664 1617.04,-664 1617.04,-626 1559.04,-626"/>
<text xml:space="preserve" text-anchor="start" x="1559.04" y="-650" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="1559.04" y="-636.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ HTTPS ]</text>
</g>
<!-- jobscheduler&#45;&gt;keycloak -->
<g id="edge20" class="edge">
<title>jobscheduler&#45;&gt;keycloak</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1932.94,-724.16C1934.24,-606.39 1917.36,-400.39 1796,-288 1696.62,-195.96 1319.62,-159.99 1095.81,-146.53"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1096.27,-143.93 1088.63,-146.11 1095.96,-149.17 1096.27,-143.93"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1921.37,-457 1921.37,-495 1979.37,-495 1979.37,-457 1921.37,-457"/>
<text xml:space="preserve" text-anchor="start" x="1921.37" y="-481" font-family="Arial" font-size="14.00" fill="#c9c9c9">OAUTH</text>
<text xml:space="preserve" text-anchor="start" x="1921.37" y="-467.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ HTTPS ]</text>
</g>
<!-- jobscheduler&#45;&gt;postgres -->
<g id="edge21" class="edge">
<title>jobscheduler&#45;&gt;postgres</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1982.2,-724.31C2043.16,-630.43 2149.77,-482.75 2272,-386 2329.17,-340.75 2490.5,-266.15 2617.7,-210.76"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2618.58,-213.24 2624.41,-207.85 2616.48,-208.43 2618.58,-213.24"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2272,-457 2272,-495 2331,-495 2331,-457 2272,-457"/>
<text xml:space="preserve" text-anchor="start" x="2272" y="-481" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="2272" y="-467.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ Npgsql ]</text>
</g>
<!-- migrations&#45;&gt;postgres -->
<g id="edge22" class="edge">
<title>migrations&#45;&gt;postgres</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M3161.34,-724.19C3080.95,-598.18 2934.28,-368.29 2850.71,-237.29"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2853.17,-236.27 2846.93,-231.36 2848.75,-239.1 2853.17,-236.27"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="3059.73,-457 3059.73,-495 3118.73,-495 3118.73,-457 3059.73,-457"/>
<text xml:space="preserve" text-anchor="start" x="3059.73" y="-481" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="3059.73" y="-467.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ Npgsql ]</text>
</g>
<!-- api&#45;&gt;keycloak -->
<g id="edge23" class="edge">
<title>api&#45;&gt;keycloak</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1085.7,-386.28C1055.97,-340.25 1019.59,-283.91 989.06,-236.64"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="991.35,-235.34 985.07,-230.47 986.94,-238.19 991.35,-235.34"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1041.01,-288 1041.01,-326 1099.01,-326 1099.01,-288 1041.01,-288"/>
<text xml:space="preserve" text-anchor="start" x="1041.01" y="-312" font-family="Arial" font-size="14.00" fill="#c9c9c9">OAUTH</text>
<text xml:space="preserve" text-anchor="start" x="1041.01" y="-298.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ HTTPS ]</text>
</g>
<!-- api&#45;&gt;postgres -->
<g id="edge24" class="edge">
<title>api&#45;&gt;postgres</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1302.89,-410.84C1330.3,-401.47 1358.74,-392.72 1386,-386 1644.37,-322.31 2316,-297.03 2573,-228 2587.64,-224.07 2602.61,-219.37 2617.5,-214.23"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2618.21,-216.76 2624.41,-211.79 2616.46,-211.81 2618.21,-216.76"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2172.86,-288 2172.86,-326 2231.86,-326 2231.86,-288 2172.86,-288"/>
<text xml:space="preserve" text-anchor="start" x="2172.86" y="-312" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="2172.86" y="-298.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ Npgsql ]</text>
</g>
<!-- api&#45;&gt;cache -->
<g id="edge25" class="edge">
<title>api&#45;&gt;cache</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M983.27,-416.29C955.52,-406.15 926.93,-395.74 900,-386 722.34,-321.76 518.65,-249.18 378.49,-199.41"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="379.73,-197.07 371.79,-197.03 377.98,-202.02 379.73,-197.07"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="729.3,-288 729.3,-326 781.3,-326 781.3,-288 729.3,-288"/>
<text xml:space="preserve" text-anchor="start" x="729.3" y="-312" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="729.3" y="-298.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ Redis ]</text>
</g>
<!-- api&#45;&gt;messagebus -->
<g id="edge26" class="edge">
<title>api&#45;&gt;messagebus</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1285.62,-386.21C1348.14,-350.83 1423.64,-312.72 1496,-288 1728.33,-208.64 2010.96,-170.09 2187.73,-152.46"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2187.95,-155.08 2195.15,-151.73 2187.43,-149.85 2187.95,-155.08"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1496,-288 1496,-326 1551,-326 1551,-288 1496,-288"/>
<text xml:space="preserve" text-anchor="start" x="1496" y="-312" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="1496" y="-298.2" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ AMQP ]</text>
</g>
<!-- user&#45;&gt;webapp -->
<g id="edge1" class="edge">
<title>user&#45;&gt;webapp</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1134.93,-1071.3C1205.09,-1021.77 1292.45,-960.11 1363.89,-909.68"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1364.99,-912.11 1369.6,-905.64 1361.96,-907.82 1364.99,-912.11"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1268.16,-973.2 1268.16,-1011.2 1326.16,-1011.2 1326.16,-973.2 1268.16,-973.2"/>
<text xml:space="preserve" text-anchor="start" x="1268.16" y="-997.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="1268.16" y="-983.4" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ HTTPS ]</text>
</g>
<!-- user&#45;&gt;nativeapp -->
<g id="edge2" class="edge">
<title>user&#45;&gt;nativeapp</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M849.21,-1130.92C779.11,-1109.65 702.57,-1073.24 657,-1011.2 636.71,-983.58 629.39,-947.55 627.99,-913.91"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="630.62,-914.02 627.82,-906.58 625.38,-914.14 630.62,-914.02"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="657,-979.7 657,-1004.7 700,-1004.7 700,-979.7 657,-979.7"/>
<text xml:space="preserve" text-anchor="start" x="657" y="-990.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
</g>
<!-- user&#45;&gt;tuiapp -->
<g id="edge3" class="edge">
<title>user&#45;&gt;tuiapp</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M985.84,-1071.44C981,-1040.11 979.38,-1004.82 987,-973.2 991.88,-952.96 999.81,-932.41 1008.85,-913.1"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1011.16,-914.36 1012.05,-906.46 1006.43,-912.08 1011.16,-914.36"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="987,-979.7 987,-1004.7 1030,-1004.7 1030,-979.7 987,-979.7"/>
<text xml:space="preserve" text-anchor="start" x="987" y="-990.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
</g>
<!-- admin&#45;&gt;webapp -->
<g id="edge4" class="edge">
<title>admin&#45;&gt;webapp</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1475.73,-1071.3C1479.9,-1023.28 1485.06,-963.85 1489.37,-914.31"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1491.98,-914.61 1490.01,-906.91 1486.75,-914.16 1491.98,-914.61"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1483.9,-973.2 1483.9,-1011.2 1541.9,-1011.2 1541.9,-973.2 1483.9,-973.2"/>
<text xml:space="preserve" text-anchor="start" x="1483.9" y="-997.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="1483.9" y="-983.4" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ HTTPS ]</text>
</g>
<!-- admin&#45;&gt;nativeapp -->
<g id="edge5" class="edge">
<title>admin&#45;&gt;nativeapp</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1308.07,-1097.75C1280.29,-1088.08 1251.49,-1078.8 1224,-1071.2 1087.9,-1033.55 1041.74,-1066.93 912,-1011.2 853.56,-986.1 795.34,-946.93 747.7,-910.18"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="749.46,-908.22 741.93,-905.69 746.23,-912.36 749.46,-908.22"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="912,-979.7 912,-1004.7 955,-1004.7 955,-979.7 912,-979.7"/>
<text xml:space="preserve" text-anchor="start" x="912" y="-990.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
</g>
<!-- admin&#45;&gt;tuiapp -->
<g id="edge6" class="edge">
<title>admin&#45;&gt;tuiapp</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1308.1,-1099.54C1239.69,-1071 1169.84,-1037.53 1145,-1011.2 1119.41,-984.07 1101.99,-947.45 1090.29,-913.19"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="1092.92,-912.78 1088.09,-906.47 1087.93,-914.42 1092.92,-912.78"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="1145,-979.7 1145,-1004.7 1188,-1004.7 1188,-979.7 1145,-979.7"/>
<text xml:space="preserve" text-anchor="start" x="1145" y="-990.7" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
</g>
<!-- admin&#45;&gt;pgadmin -->
<g id="edge7" class="edge">
<title>admin&#45;&gt;pgadmin</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1627.72,-1153.61C1848.12,-1139.76 2254.38,-1097 2573,-965.2 2607.04,-951.12 2641.03,-930.94 2671.61,-909.92"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2673.01,-912.15 2677.66,-905.71 2670,-907.84 2673.01,-912.15"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2545.14,-973.2 2545.14,-1011.2 2603.14,-1011.2 2603.14,-973.2 2545.14,-973.2"/>
<text xml:space="preserve" text-anchor="start" x="2545.14" y="-997.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="2545.14" y="-983.4" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ HTTPS ]</text>
</g>
<!-- admin&#45;&gt;redisinsight -->
<g id="edge8" class="edge">
<title>admin&#45;&gt;redisinsight</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1308,-1095.15C1280.35,-1085.85 1251.62,-1077.36 1224,-1071.2 873.51,-993.02 742.36,-1129.41 423,-965.2 392.13,-949.33 360.59,-929.59 331.5,-909.7"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="333.12,-907.63 325.46,-905.53 330.14,-911.95 333.12,-907.63"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="513.57,-973.2 513.57,-1011.2 571.57,-1011.2 571.57,-973.2 513.57,-973.2"/>
<text xml:space="preserve" text-anchor="start" x="513.57" y="-997.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="513.57" y="-983.4" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ HTTPS ]</text>
</g>
<!-- admin&#45;&gt;messagebusadmindashboard -->
<g id="edge9" class="edge">
<title>admin&#45;&gt;messagebusadmindashboard</title>
<path fill="none" stroke="#8d8d8d" stroke-width="2" stroke-dasharray="5,2" d="M1627.82,-1129.58C1768.08,-1099.13 1975.28,-1045.29 2143,-965.2 2175.11,-949.87 2207.65,-929.9 2237.37,-909.55"/>
<polygon fill="#8d8d8d" stroke="#8d8d8d" stroke-width="2" points="2238.51,-911.95 2243.19,-905.53 2235.53,-907.64 2238.51,-911.95"/>
<polygon fill="#18191b" fill-opacity="0.627451" stroke="none" points="2108.68,-973.2 2108.68,-1011.2 2166.68,-1011.2 2166.68,-973.2 2108.68,-973.2"/>
<text xml:space="preserve" text-anchor="start" x="2108.68" y="-997.2" font-family="Arial" font-size="14.00" fill="#c9c9c9">Uses</text>
<text xml:space="preserve" text-anchor="start" x="2108.68" y="-983.4" font-family="Arial" font-size="11.00" fill="#c9c9c9">[ HTTPS ]</text>
</g>
</g>
</svg>
`;default:throw Error(`Unknown viewId: `+e)}};export{e as dotSource,t as svgSource};