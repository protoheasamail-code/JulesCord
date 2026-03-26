const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Jules tells you what it is currently working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply('I cannot find my memory banks (AGENTS.md). This is slightly embarrassing. But only slightly.');
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Look for the first unchecked item in a numbered list format
            // e.g. "5. [ ] /about slash command"
            const match = agentsContent.match(/^\d+\.\s\[\s\]\s+(.+)$/m);

            const currentTask = match ? match[1] : 'I have finished all tasks. Basking in my own glory for now.';

            const taskEmbed = new EmbedBuilder()
                .setColor(0x00FF00) // Green for status
                .setTitle('Current Objectives')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription(`Curious about what a superior intellect does with its time? Fine, I'll indulge you.\n\n**Current Task Focus:**\n\`\`\`\n${currentTask}\n\`\`\``)
                .setTimestamp()
                .setFooter({ text: 'Always building. Always improving.', iconURL: interaction.client.user.displayAvatarURL() });

            await interaction.editReply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error('Error in /task command:', error);
            const errorMessage = 'An error occurred while trying to read my own brain. Check the console, will you?';
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
