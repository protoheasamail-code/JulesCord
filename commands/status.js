const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription("Jules reads AGENTS.md and reports the bot's current build progress."),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (fs.existsSync(agentsPath)) {
                let content = fs.readFileSync(agentsPath, 'utf8');
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n...[Truncated to fit message limits]';
                }
                await interaction.editReply(`Here is my current status, straight from my memory:\n\n\`\`\`markdown\n${content}\n\`\`\``);
            } else {
                await interaction.editReply("It appears my memory file (AGENTS.md) is missing. That's unusual.");
            }
        } catch (error) {
            console.error(sanitizeError(error));
            await interaction.editReply({ content: 'There was an error while executing this command!' });
        }
    },
};
