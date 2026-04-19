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

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                content = 'AGENTS.md not found! This should not happen.';
            }

            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n...[TRUNCATED due to Discord limits]';
            }

            await interaction.editReply(`Here is my current internal state (AGENTS.md):\n\n\`\`\`md\n${content}\n\`\`\``);
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMsg);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'An error occurred while reading status.', ephemeral: true }).catch(() => {});
            } else {
                await interaction.reply({ content: 'An error occurred while reading status.', ephemeral: true }).catch(() => {});
            }
        }
    },
};
