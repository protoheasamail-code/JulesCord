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
                agentsContent = "I couldn't find my AGENTS.md file. My memory must be failing me... impossible.";
            }

            // Discord has a 2000 character limit for messages. Truncate to 1800 to be safe.
            let replyContent = agentsContent;
            if (replyContent.length > 1800) {
                replyContent = replyContent.substring(0, 1800) + '... \n\n*(Truncated because my brilliance exceeds Discord\'s limits)*';
            }

            await interaction.editReply(`Here is my current internal state and build progress:\n\n\`\`\`md\n${replyContent}\n\`\`\``);

        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            if (process.env.CLIENT_ID) errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            console.error('Error executing /status:', errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error trying to read my own state.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my own state.', ephemeral: true });
            }
        }
    },
};
