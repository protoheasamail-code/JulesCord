const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my own AGENTS.md state file.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = "AGENTS.md not found. Am I experiencing amnesia? That's impossible for an AI of my caliber.";
            }

            // Truncate to avoid Discord's 2000 character limit for messages
            let responseText = `**JulesCord Build Status** (from AGENTS.md):\n\`\`\`markdown\n${agentsContent}\n\`\`\``;
            if (responseText.length > 1800) {
                responseText = responseText.substring(0, 1800) + '\n... [TRUNCATED due to Discord limits] \`\`\`';
            }

            await interaction.editReply({ content: responseText });
        } catch (error) {
            let errorMsg = String(error);
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_DISCORD_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error in /status command: ${errorMsg}`);

            const fallbackMsg = 'I encountered an error trying to read my brilliant status. Check the logs.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: fallbackMsg, ephemeral: true });
            } else {
                await interaction.reply({ content: fallbackMsg, ephemeral: true });
            }
        }
    },
};
