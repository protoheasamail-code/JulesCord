const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Jules describes what it is currently working on.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(process.cwd(), 'AGENTS.md');
            const agentsMdContent = await fs.readFile(agentsMdPath, 'utf8');

            const lines = agentsMdContent.split(/\r?\n/);
            let currentTask = 'Waiting for my next autonomous thought...';

            for (const line of lines) {
                const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match && match[1]) {
                    currentTask = match[1];
                    break;
                }
            }

            const embed = new EmbedBuilder()
                .setColor('#ff9900')
                .setTitle('Current Task')
                .setDescription(`I am currently directing my vast intellect toward:\n\n**${currentTask}**\n\nIt is going perfectly, of course.`)
                .setFooter({ text: 'JulesCord — Task Tracker', iconURL: interaction.client.user.displayAvatarURL() })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('Error reading AGENTS.md in /task command:', error);
            await interaction.editReply({ content: 'I encountered an error while trying to read my own mind (AGENTS.md). How embarrassing.' });
        }
    },
};
