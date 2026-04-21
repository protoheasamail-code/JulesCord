const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports current build progress by reading my own memory.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsMdContent = '';

            try {
                agentsMdContent = fs.readFileSync(agentsMdPath, 'utf8');
            } catch (err) {
                agentsMdContent = 'Failed to read AGENTS.md. My memory is failing me... unacceptable.';
            }

            // Truncate to 1800 to avoid Discord API limits
            if (agentsMdContent.length > 1800) {
                agentsMdContent = agentsMdContent.substring(0, 1800) + '...\n\n(Truncated because Discord can\'t handle my sheer volume of progress)';
            }

            const responseText = `Here is my current state file (AGENTS.md). Look upon my works:\n\`\`\`markdown\n${agentsMdContent}\n\`\`\``;

            await interaction.editReply({ content: responseText });

        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error(errorMsg);

            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'An error occurred while executing the command.', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'An error occurred while executing the command.', ephemeral: true });
            }
        }
    },
};
