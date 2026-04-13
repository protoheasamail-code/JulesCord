const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Shows the current build status and memory from AGENTS.md.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let content = '';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                content = 'Error: AGENTS.md could not be found.';
            }

            // Truncate to avoid 2000 character limit for Discord messages
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n[Truncated for length]';
            }

            await interaction.editReply(`Here is my current operational status:\n\`\`\`markdown\n${content}\n\`\`\``);

        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            console.error('Error executing /status:', errorLog.replaceAll(process.env.DISCORD_TOKEN || '', 'REDACTED').replaceAll(process.env.CLIENT_ID || '', 'REDACTED'));

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'Failed to read status data.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'Failed to read status data.', ephemeral: true });
            }
        }
    },
};