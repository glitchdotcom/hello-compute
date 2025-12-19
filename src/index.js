const { Client, GatewayIntentBits } = require('discord.js');
const client = new Client({ 
  intents: [
    GatewayIntentBits.Guilds, 
    GatewayIntentBits.GuildMessages, 
    GatewayIntentBits.MessageContent 
  ] 
});

const TOKEN = 'SEU_TOKEN_AQUI'; // <--- COLOQUE SEU TOKEN AQUI
const PREFIX = '!';

client.on('ready', () => {
  console.log(`✅ H4SH PRONTO: ${client.user.tag}`);
});

client.on('messageCreate', async (message) => {
  if (message.content === `${PREFIX}raid`) {
    message.reply("☣️ **INICIANDO PROPAGAÇÃO...**");

    // Loop de criação e mensagem
    for (let i = 1; i <= 50; i++) {
      try {
        // Cria o canal
        const canal = await message.guild.channels.create({ name: `h4sh-raid-${i}` });
        // Manda o @everyone no canal novo
        await canal.send("@everyone H4SH-E-AURA DOMINOU TUDO!");
        console.log(`Canal ${i} criado e mensagem enviada.`);
      } catch (e) {
        console.log("Erro de permissão ou limite.");
      }
      // Delay de 1 segundo para não ser bloqueado
      await new Promise(r => setTimeout(r, 1000));
    }
  }
});

client.login(TOKEN);
