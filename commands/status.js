const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md and reports the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const content = fs.readFileSync(agentsPath, 'utf8');

            // Truncate to 1800 chars to avoid Discord 2000 char limit
            const truncated = content.length > 1800 ? content.substring(0, 1800) + '...\n\n(Truncated for length)' : content;

            await interaction.editReply({
                content: `Here is my current state file:\n\n\`\`\`markdown\n${truncated}\n\`\`\``
            });
        } catch (error) {
            await interaction.editReply('Error reading my state file. Maybe I broke myself?');
            console.error(error);
        }
    },
};