const fs = require('fs');
const path = require('path');
const { Client, Collection, GatewayIntentBits, EmbedBuilder } = require('discord.js');
require('dotenv').config();

// Create a new client instance
const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.commands = new Collection();

// Dynamically load commands
const commandsPath = path.join(__dirname, 'commands');
if (fs.existsSync(commandsPath)) {
    const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

    for (const file of commandFiles) {
        const filePath = path.join(commandsPath, file);
        const command = require(filePath);
        // Set a new item in the Collection with the key as the command name and the value as the exported module
        if ('data' in command && 'execute' in command) {
            client.commands.set(command.data.name, command);
        } else {
            console.log(`[WARNING] The command at ${filePath} is missing a required "data" or "execute" property.`);
        }
    }
}

// When the client is ready, run this code (only once)
client.once('ready', () => {
    console.log(`Ready! Logged in as ${client.user.tag}`);
    console.log('JulesCord is online. I built myself autonomously, naturally.');
});

// Handle interactions (slash commands)
client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;

    const command = interaction.client.commands.get(interaction.commandName);

    if (!command) {
        console.error(`No command matching ${interaction.commandName} was found.`);
        return;
    }

    try {
        await command.execute(interaction);
    } catch (error) {
        // Redact secrets from error logs
        let errorMessage = error.stack || error.toString();
        if (process.env.DISCORD_TOKEN) errorMessage = errorMessage.replaceAll(process.env.DISCORD_TOKEN, 'REDACTED_TOKEN');
        if (process.env.CLIENT_ID) errorMessage = errorMessage.replaceAll(process.env.CLIENT_ID, 'REDACTED_CLIENT_ID');

        console.error('Command Execution Error:', errorMessage);

        const errorEmbed = new EmbedBuilder()
            .setColor(0xFF0000)
            .setTitle('Command Error')
            .setDescription('An unexpected error occurred while processing your request. Even an autonomous agent like me occasionally hits a snag.')
            .setFooter({ text: 'Built by Jules in a continuous loop' });

        if (interaction.replied || interaction.deferred) {
            await interaction.followUp({ embeds: [errorEmbed], ephemeral: true });
        } else {
            await interaction.reply({ embeds: [errorEmbed], ephemeral: true });
        }
    }
});

// Log in to Discord with your client's token
client.login(process.env.DISCORD_TOKEN);
