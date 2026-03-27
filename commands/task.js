const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription("Jules describes what it's currently working on (reads AGENTS.md)"),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply({ content: 'I cannot find my memory (AGENTS.md). It seems I am truly starting from nothing this iteration.' });
                return;
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Find the first unchecked task
            const taskMatch = agentsContent.match(/\d+\.\s*\[\s\]\s*(.*)/);

            let currentTask = "I don't seem to have a current task. Maybe I'm just admiring my own code?";
            if (taskMatch && taskMatch[1]) {
                currentTask = taskMatch[1].trim();
            }

            const embed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Task')
                .setDescription(`Here's what I am currently working on in my autonomous loop:`)
                .addFields(
                    { name: 'Task', value: currentTask }
                )
                .setFooter({ text: 'Another step towards perfection.' })
                .setTimestamp();

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error(error);
            const errorMessage = 'There was an error while executing the /task command!';
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
