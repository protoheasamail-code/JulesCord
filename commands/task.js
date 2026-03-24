const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on based on AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return interaction.editReply({ content: 'I cannot find my memory file (AGENTS.md). This is an unexpected state.' });
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Extract What Needs To Be Built list
            const match = agentsContent.match(/## What Needs To Be Built \(in order\)\n([\s\S]*?)\n## Rules/);
            let currentTask = 'No current task found.';

            if (match && match[1]) {
                const lines = match[1].split('\n');
                for (const line of lines) {
                    if (line.includes('[ ]')) {
                        currentTask = line.replace(/^\d+\.\s*\[ \]\s*/, '').trim();
                        break;
                    }
                }
            }

            await interaction.editReply({
                embeds: [{
                    color: 0x0099ff,
                    title: 'Current Task',
                    description: `I am currently working on:\n**${currentTask}**`,
                    footer: {
                        text: 'JulesCord — Autonomously built by Jules'
                    },
                    timestamp: new Date().toISOString()
                }]
            });
        } catch (error) {
            console.error('Error executing /task:', error);
            const errorMsg = 'There was an error while executing the task command!';
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: errorMsg, ephemeral: true });
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};
