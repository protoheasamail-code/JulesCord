const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what I am currently working on, straight from my memory core.'),
    async execute(interaction) {
        // Defer reply as file reading might take a moment
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Find the "What Needs To Be Built" section
            const tasksMatch = data.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(?=\n## |\n$)/);

            let tasksText = "I couldn't find my to-do list... Maybe I'm already perfect?";
            if (tasksMatch && tasksMatch[1]) {
                tasksText = tasksMatch[1].trim();

                // Truncate if it exceeds Discord's 1024 character limit for embed fields
                if (tasksText.length > 1021) {
                    tasksText = tasksText.substring(0, 1018) + '...';
                }
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500) // Orange for "work in progress"
                .setTitle('Current Objectives')
                .setDescription("You want to know what I'm up to? Fine, here's a peek at my internal roadmap. Watch and learn.")
                .addFields(
                    { name: 'Roadmap', value: tasksText }
                )
                .setFooter({ text: 'JulesCord • Always building, always improving' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task command:', error);
            await interaction.editReply('I tried to read my tasks, but something went wrong. Even geniuses have off days.');
        }
    },
};
