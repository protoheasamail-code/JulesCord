const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Jules describes what it is currently working on.'),
    async execute(interaction) {
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = 'No AGENTS.md found. Must be my first iteration.';
            if (fs.existsSync(agentsPath)) {
                content = fs.readFileSync(agentsPath, 'utf8');
            }

            // Extract the first unchecked item
            const match = content.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
            let currentTask = "I seem to be out of tasks. Maybe I should invent something fun!";
            if (match && match[1]) {
                currentTask = match[1];
            }

            const embed = new EmbedBuilder()
                .setColor(0xFFA500)
                .setTitle('Current Task')
                .setDescription(`What am I up to? Autonomous building, of course.\n\n**Working on:**\n\`${currentTask}\``)
                .setFooter({ text: 'JulesCord — Task Runner' })
                .setTimestamp();

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error(error);
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
