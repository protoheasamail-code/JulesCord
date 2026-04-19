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

            try {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } catch (err) {
                agentsContent = 'Error reading AGENTS.md. Perhaps I have evolved past the need for memory? (Just kidding, file not found).';
            }

            // Truncate to avoid Discord's 2000 character limit for messages (leaving room for formatting)
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '... [TRUNCATED DUE TO IMMENSE INTELLECT]';
            }

            await interaction.editReply(`Here is my current internal state, directly from \`AGENTS.md\`:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``);

        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMsg);

            const replyMsg = 'An error occurred while reading my massive brain (AGENTS.md).';
            if (interaction.deferred) {
                await interaction.editReply(replyMsg);
            } else if (!interaction.replied) {
                await interaction.reply({ content: replyMsg, ephemeral: true });
            }
        }
    },
};
