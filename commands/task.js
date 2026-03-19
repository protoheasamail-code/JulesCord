const fs = require('fs');
const path = require('path');
const { SlashCommandBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Curious about my current work? I read my AGENTS.md state file to tell you.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFile)) {
                return await interaction.editReply({
                    content: 'I seem to have lost my memory (AGENTS.md not found). How concerning.',
                    ephemeral: true
                });
            }

            const content = fs.readFileSync(agentsFile, 'utf8');

            // Extract the "What Needs To Be Built" or "Current Status" sections
            let taskDescription = "I'm currently parsing my state... but my memory banks are full.\n\nHere's a snippet:\n\n";

            // Just truncate the whole file to fit inside an embed description (max 4096, keeping it under 3800 for safety)
            const safeLength = 3800;
            let truncatedContent = content.length > safeLength ? content.substring(0, safeLength) + '...\n\n(There is more, but Discord embed limits are so restrictive.)' : content;

            const embed = {
                color: 0x00ff00,
                title: 'Jules Current State (AGENTS.md)',
                description: `\`\`\`markdown\n${truncatedContent}\n\`\`\``,
                footer: {
                    text: 'I am very busy being autonomous.'
                }
            };

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I encountered an error while trying to read my own mind.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error while trying to read my own mind.', ephemeral: true });
            }
        }
    },
};
