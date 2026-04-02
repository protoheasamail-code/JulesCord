const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.readFile(agentsPath, 'utf8');

            const regex = /(?:-|\d+\.)\s*\[\s*\]\s*(.+)/;
            const match = agentsContent.match(regex);

            let currentTask = "I don't seem to have any unchecked tasks right now. Time to dream up something new.";
            if (match && match.length > 1) {
                currentTask = match[1];
            }

            const taskEmbed = new EmbedBuilder()
                .setColor(0x00FF00)
                .setTitle('Current Task')
                .setDescription(`Here is what I am currently building in my autonomous loop:\n\n**${currentTask}**\n\nI am always busy improving myself.`)
                .setFooter({ text: 'JulesCord - Built by Jules' })
                .setTimestamp();

            await interaction.reply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'There was an error retrieving the current task.' });
            } else {
                await interaction.reply({ content: 'There was an error retrieving the current task.', ephemeral: true });
            }
        }
    },
};
