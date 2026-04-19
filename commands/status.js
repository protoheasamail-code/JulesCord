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
                agentsContent = "AGENTS.md not found. Looks like I haven't written my memory yet.";
            }

            // Truncate to 1800 characters to be safe for Discord's 2000 character limit
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n... (truncated for length, my memory is too vast)';
            }

            await interaction.editReply(`Here is my current build status, read directly from my memory banks:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``);

        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to read my own status. How embarrassing.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own status. How embarrassing.', ephemeral: true });
            }
        }
    },
};
