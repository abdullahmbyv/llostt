const {
  Client,
  GatewayIntentBits,
  SlashCommandBuilder,
  REST,
  Routes
} = require("discord.js");

const config = require("./config.json");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});


// ===========================
// الرتبة المسموح لها تتحكم بالبوت
// ===========================

const allowedRole =
"1509630616642126106";


// ===========================
// الرومات اللي فيها الخط الفاصل
// ===========================

const separatorRooms = [
  "1492308898445656247",
  "1494626501834834042",
  "1494626582080524320",
  "1508082018259439647",
  "1505248915786829974",
  "1508081393677238473",
  "1492312423435341927",
  "1492312201455734975",
  "1495112285075669022",
  "1492311639872241745"
];


// ===========================
// رابط الخط الفاصل
// ===========================

const separatorGif =
"https://cdn.discordapp.com/attachments/1508098565367402577/1509628950354333797/IMG_3890.gif";


// ===========================
// أوامر السلاش
// ===========================

const commands = [

  new SlashCommandBuilder()
    .setName("addrole")
    .setDescription("إضافة رتبة")
    .addUserOption(option =>
      option
      .setName("member")
      .setDescription("العضو")
      .setRequired(true)
    )
    .addRoleOption(option =>
      option
      .setName("role")
      .setDescription("الرتبة")
      .setRequired(true)
    ),

  new SlashCommandBuilder()
    .setName("createrole")
    .setDescription("إنشاء رتبة")
    .addStringOption(option =>
      option
      .setName("name")
      .setDescription("اسم الرتبة")
      .setRequired(true)
    )

].map(cmd => cmd.toJSON());


// ===========================
// تسجيل أوامر السلاش
// ===========================

const rest = new REST({
  version: "10"
}).setToken(config.token);

(async () => {

  try {

    await rest.put(
      Routes.applicationCommands(
        config.clientId
      ),
      { body: commands }
    );

    console.log(
      "تم تسجيل أوامر السلاش"
    );

  } catch (err) {

    console.log(err);

  }

})();


// ===========================
// تشغيل البوت
// ===========================

client.once("ready", () => {

  console.log(
    `${client.user.tag} شغال`
  );

});


// ===========================
// أوامر السلاش
// ===========================

client.on(
  "interactionCreate",
  async interaction => {

    if (
      !interaction.isChatInputCommand()
    ) return;


    // ===========================
    // addrole
    // ===========================

    if (
      interaction.commandName ===
      "addrole"
    ) {

      if (
        !interaction.member.roles.cache.has(
          allowedRole
        )
      ) {

        return interaction.reply({
          content:
          "ما عندك صلاحية",
          ephemeral: true
        });

      }

      const member =
      interaction.options.getMember(
        "member"
      );

      const role =
      interaction.options.getRole(
        "role"
      );

      await member.roles.add(role);

      interaction.reply(
        `تمت إضافة رتبة ${role.name}`
      );

    }


    // ===========================
    // createrole
    // ===========================

    if (
      interaction.commandName ===
      "createrole"
    ) {

      if (
        !interaction.member.roles.cache.has(
          allowedRole
        )
      ) {

        return interaction.reply({
          content:
          "ما عندك صلاحية",
          ephemeral: true
        });

      }

      const name =
      interaction.options.getString(
        "name"
      );

      await interaction.guild.roles.create({
        name: name
      });