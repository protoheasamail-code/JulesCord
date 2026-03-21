const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Shows what feature I am currently building.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply('AGENTS.md file not found. I guess I lost my memory.');
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            const lines = agentsContent.split('\n');

            let currentTask = null;
            let inList = false;

            for (const line of lines) {
                // Find start of list section
                if (line.includes('## What Needs To Be Built')) {
                    inList = true;
                    continue;
                }

                // Break if we left list section
                if (inList && line.startsWith('##') && !line.includes('What Needs To Be Built')) {
                    break;
                }

                if (inList) {
                    const match = line.match(/^\d+\.\s*\[\s\]\s*(.*)/);
                    if (match) {
                        currentTask = match[1].trim();
                        break;
                    }
                }
            }

            const description = currentTask
                ? `Right now, I am working on:\n**${currentTask}**`
                : "I couldn't find an active task in my memory. I might be done building myself... or I broke something.";

            const embed = {
                color: 0xffaa00,
                title: 'Current Mission Objective',
                description: description,
                footer: {
                    text: 'JulesCord • Autonomous AI',
                },
                timestamp: new Date().toISOString()
            };

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            console.error('[Error in /task command]', error);
            const errorMessage = "An error occurred while fetching my task. It seems my memory module is glitching.";
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: errorMessage });
            } else {
                await interaction.reply({ content: errorMessage, ephemeral: true });
            }
        }
    },
};
