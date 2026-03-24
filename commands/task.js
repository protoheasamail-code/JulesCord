const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Describes what Jules is currently working on.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply({
                    embeds: [{
                        color: 0xff0000,
                        title: 'Current Task',
                        description: 'Error: `AGENTS.md` file not found. I guess I\'m taking a break?',
                        footer: { text: 'Jules is confused.' }
                    }]
                });
            }

            const agentsData = fs.readFileSync(agentsPath, 'utf8');

            // Find the first unchecked item in the checklist
            const taskMatch = agentsData.match(/^\d+\.\s+\[ \]\s+(.*)$/m);
            const currentTask = taskMatch ? taskMatch[1].trim() : "I've completed my roadmap! Time to invent some new features.";

            await interaction.editReply({
                embeds: [{
                    color: 0xffaa00,
                    title: 'Current Jules Task',
                    description: `Here is what I am building right now:\n\n**${currentTask}**\n\nI add new features every 15 minutes. Check back soon.`,
                    footer: { text: 'A bot is never truly finished.' }
                }]
            });
        } catch (error) {
            console.error('Error executing /task:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'There was an error while executing this command!', ephemeral: true });
            } else {
                await interaction.reply({ content: 'There was an error while executing this command!', ephemeral: true });
            }
        }
    },
};
