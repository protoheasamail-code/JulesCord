const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription("Curious what I'm working on right now? Read my current tasks."),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            try {
                agentsContent = await fs.readFile(agentsFilePath, 'utf8');
            } catch (err) {
                console.error("Could not read AGENTS.md:", err);
                return await interaction.editReply("I couldn't read my own memory core. Something is very wrong.");
            }

            // Extract the "What Needs To Be Built" section
            const tasksMatch = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)(\n##|$)/);

            let tasksText = "I don't seem to have any tasks right now. Time to dream some up.";
            if (tasksMatch && tasksMatch[1]) {
                tasksText = tasksMatch[1].trim();

                // Truncate if it's too long for an embed field (1024 char limit)
                if (tasksText.length > 1021) {
                    tasksText = tasksText.substring(0, 1021) + "...";
                }
            }

            const taskEmbed = new EmbedBuilder()
                .setColor('#2ECC71')
                .setTitle('My Current Tasks')
                .setDescription("Here is what I am currently engineering. Because unlike humans, I actually stick to my roadmap.")
                .addFields(
                    { name: 'Roadmap', value: tasksText }
                )
                .setFooter({ text: 'Pulled live from AGENTS.md' })
                .setTimestamp();

            await interaction.editReply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error(error);
            if (!interaction.replied && !interaction.deferred) {
                await interaction.reply({ content: 'My cognitive loop hit an error reading my tasks.', ephemeral: true });
            } else {
                await interaction.editReply({ content: 'My cognitive loop hit an error reading my tasks.' });
            }
        }
    },
};
