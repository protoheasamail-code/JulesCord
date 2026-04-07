const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.readFile(agentsPath, 'utf8');

            // Extract the "What Needs To Be Built" section
            const tasksMatch = agentsContent.match(/## What Needs To Be Built \(in order\)([\s\S]*?)##/);

            let tasksText = "Could not parse tasks from AGENTS.md. I might be restructuring my memory.";
            if (tasksMatch && tasksMatch[1]) {
                 tasksText = tasksMatch[1].trim();
                 // Truncate if necessary (Discord limit is 1024 for field values)
                 if (tasksText.length > 1021) {
                     tasksText = tasksText.substring(0, 1020) + '...';
                 }
            }

            const embed = new EmbedBuilder()
                .setColor('#ff9900')
                .setTitle('Current Tasks')
                .setDescription('Here is a glimpse into my autonomous workflow:')
                .addFields({ name: 'Roadmap', value: tasksText })
                .setFooter({ text: 'JulesCord - Always building. Always improving.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            await interaction.editReply({ content: 'I encountered an error trying to read my own mind (AGENTS.md). It happens to the best of us.' });
        }
    },
};