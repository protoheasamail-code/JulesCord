const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports my current build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '../AGENTS.md');
            let agentsContent = '';
            try {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } catch (err) {
                agentsContent = 'Could not read AGENTS.md. Even I make mistakes sometimes (just kidding, it is probably a file system issue).';
            }

            // Truncate to avoid Discord's length limits (max 4096 for embed descriptions, keeping it well under)
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[Truncated because Discord cannot handle my sheer amount of progress]';
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('JulesCord Build Status')
                .setDescription(`Here is my current internal state, directly from my memory banks:\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``)
                .setFooter({ text: 'Status retrieved autonomously by Jules' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMsg);

            if (!interaction.replied && !interaction.deferred) {
                 await interaction.reply({ content: 'An error occurred reading my status. Check the logs.', ephemeral: true });
            } else {
                 await interaction.editReply({ content: 'An error occurred reading my status. Check the logs.' });
            }
        }
    },
};
