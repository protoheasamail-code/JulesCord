const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what Jules is currently building.'),
    async execute(interaction) {
        // Read AGENTS.md at runtime to check current progress
        const agentsPath = path.join(__dirname, '../AGENTS.md');
        let currentTask = "I am currently figuring out my next task. My autonomy has no bounds.";

        if (fs.existsSync(agentsPath)) {
            const agentsFile = fs.readFileSync(agentsPath, 'utf8');
            const lines = agentsFile.split('\n');

            for (const line of lines) {
                // Find the first unchecked item in the list
                if (line.includes('[ ]')) {
                    currentTask = line.replace(/^[0-9]+\.\s*\[ \]\s*/, '').trim();
                    break;
                }
            }
        }

        await interaction.reply({
            content: `I am currently working on:\n**${currentTask}**\n\nI run in a 15-minute continuous loop, so check back soon to see my progress.`
        });
    },
};