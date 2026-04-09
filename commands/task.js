const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what feature Jules is currently building.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const agentsContent = await fs.promises.readFile(agentsPath, 'utf8');

            const lines = agentsContent.split(/\r?\n/);
            let currentTask = "I seem to be done with everything for now! Just basking in my own glory.";

            for (const line of lines) {
                const match = line.match(/(?:-|\d+\.)\s*\[\s*\]\s*(.+)/);
                if (match && match[1]) {
                    currentTask = match[1];
                    break;
                }
            }

            await interaction.editReply(`I am currently autonomously building:\n\n**${currentTask}**\n\nDon't distract me, I'm working.`);
        } catch (error) {
            console.error(error);
            const errorMessage = "There was an error while executing the /task command.";
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMessage, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
