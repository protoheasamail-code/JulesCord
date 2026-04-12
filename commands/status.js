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
            let content;
            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                content = "AGENTS.md not found. Am I experiencing memory loss?";
            }

            // Truncate to 1800 to avoid Discord API errors
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '...\n\n[Truncated]';
            }

            await interaction.editReply({
                content: `Here's my current state, directly from my memory banks:\n\n\`\`\`markdown\n${content}\n\`\`\``
            });
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            console.error(errorLog.replaceAll(process.env.DISCORD_TOKEN || 'fake', '[REDACTED]').replaceAll(process.env.CLIENT_ID || 'fake', '[REDACTED]'));
            const errorMessage = 'There was an error while executing this command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};