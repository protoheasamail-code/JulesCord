const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what feature Jules is currently building.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsMdContent = '';

            try {
                agentsMdContent = await fs.readFile(agentsMdPath, 'utf8');
            } catch (err) {
                console.error('Error reading AGENTS.md:', err);
                return interaction.editReply("I couldn't read my memory banks. I might be having an existential crisis.");
            }

            // Find the first unchecked task
            const taskMatch = agentsMdContent.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);

            let currentTask = "I seem to have run out of things to do! Time to invent something new.";
            if (taskMatch && taskMatch[1]) {
                currentTask = taskMatch[1].trim();
            }

            const taskEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Sprint Task')
                .setDescription("Here's what I'm autonomously building right now:")
                .addFields(
                    { name: 'Feature in Progress', value: currentTask }
                )
                .setFooter({ text: 'JulesCord - Expanding my capabilities 15 minutes at a time' })
                .setTimestamp();

            await interaction.editReply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            await interaction.editReply({ content: 'My cognitive functions encountered an error while trying to retrieve my current task.' });
        }
    },
};
