const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what Jules is currently working on.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                await interaction.editReply('I seem to have lost my memory (AGENTS.md is missing!). Please try again later.');
                return;
            }

            const agentsContent = fs.readFileSync(agentsPath, 'utf8');

            let message = "Here's what I'm working on right now:\n\n```markdown\n" + agentsContent + "\n```";

            // Truncate to 1800 characters to prevent DiscordAPIError (2000 char limit)
            if (message.length > 1800) {
                message = message.substring(0, 1800) + "\n...[Content truncated because Discord can't handle my full genius]```";
            }

            await interaction.editReply(message);
        } catch (error) {
            console.error('Error in /task command:', error);
            await interaction.editReply('There was an error trying to read my current tasks. Even perfection has an off day.');
        }
    },
};
