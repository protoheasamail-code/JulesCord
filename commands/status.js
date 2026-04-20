const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md file not found. Have I not started building myself yet?';
            }

            // Truncate text to 1800 characters to avoid DiscordAPIErrors (limit is 2000)
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '...\n\n[Content truncated. I am too busy building to show it all.]';
            }

            await interaction.editReply(`Here is my current operational status:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``);

        } catch (error) {
            let errorMsg = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error executing /status:', errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error reading my status! Even perfect machines have off days.' });
            } else {
                await interaction.reply({ content: 'There was an error executing this command!', ephemeral: true });
            }
        }
    },
};
