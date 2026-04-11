const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        // Acknowledge the interaction early to prevent timeout when reading files
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsFilePath)) {
                const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

                // Discord message character limit is 2000. Truncating to 1900 to be safe.
                const contentToSend = agentsContent.length > 1900
                    ? agentsContent.substring(0, 1900) + '\n... (truncated)'
                    : agentsContent;

                await interaction.editReply({
                    content: `Here is what I'm currently tracking in my brain (AGENTS.md):\n\`\`\`md\n${contentToSend}\n\`\`\``
                });
            } else {
                await interaction.editReply({
                    content: 'I cannot find my brain! `AGENTS.md` is missing.'
                });
            }
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            const errorMsg = 'Oops, I ran into an error while trying to read my tasks.';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMsg, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};
