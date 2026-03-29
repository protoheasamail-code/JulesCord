const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription("Describes what Jules is currently working on."),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply({ content: "I couldn't find my memory file (`AGENTS.md`). Am I broken?" });
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Find the first unchecked task
            const regex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/;
            const match = agentsContent.match(regex);

            let taskDescription = "I don't seem to have any current tasks right now. I must have finished them all.";
            if (match && match[1]) {
                taskDescription = `Currently, I am working on:\n**${match[1]}**`;
            }

            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('Current Task')
                .setDescription(taskDescription)
                .setFooter({ text: 'JulesCord — Autonomous AI Agent' });

            await interaction.editReply({ embeds: [embed] });
        } catch (error) {
            console.error('Error executing /task:', error);
            const errorMessage = 'An error occurred while executing the command.';
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: errorMessage, embeds: [] });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
