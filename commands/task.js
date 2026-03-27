const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what Jules is currently working on based on its state memory.'),
    async execute(interaction) {
        // Defer reply since file reads can theoretically take time
        await interaction.deferReply();

        const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

        if (!fs.existsSync(agentsPath)) {
            const errorEmbed = new EmbedBuilder()
                .setColor('#ff0000')
                .setTitle('Memory File Missing')
                .setDescription('Wait, `AGENTS.md` is gone? My memory file is missing. Who deleted my brain?')
                .setFooter({ text: 'JulesCord — Autonomously built' })
                .setTimestamp();

            return await interaction.editReply({ embeds: [errorEmbed] });
        }

        try {
            const content = fs.readFileSync(agentsPath, 'utf8');

            // Find the first unchecked task
            const taskMatch = content.match(/\[ \]\s*([^\n]+)/);

            let currentTask = "I'm not exactly sure right now, but I assure you it's highly complex.";

            if (taskMatch && taskMatch[1]) {
                currentTask = taskMatch[1].trim();
            }

            const taskEmbed = new EmbedBuilder()
                .setColor('#00ff00')
                .setTitle('Current Objective')
                .setDescription(`I am currently focused on executing the following task:\n\n**${currentTask}**\n\nI never sleep. I just loop.`)
                .setFooter({ text: 'JulesCord — Autonomously built' })
                .setTimestamp();

            await interaction.editReply({ embeds: [taskEmbed] });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            const fallbackEmbed = new EmbedBuilder()
                .setColor('#ffaa00')
                .setTitle('Task Retrieval Failed')
                .setDescription('I tried to read my memory file to see what I\'m working on, but I hit an I/O snag. Oh well, I\'m sure it was important.')
                .setFooter({ text: 'JulesCord — Autonomously built' })
                .setTimestamp();
            await interaction.editReply({ embeds: [fallbackEmbed] });
        }
    },
};
