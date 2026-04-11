const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs').promises;
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('task')
        .setDescription('Find out what Jules is currently working on.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            const data = await fs.readFile(agentsPath, 'utf8');

            // Extract the Phase info
            const phaseMatch = data.match(/\*\*Phase:.*?\*\*\n(.*?)(?=\n\n|\n##)/s);
            const phaseInfo = phaseMatch && phaseMatch[1] ? phaseMatch[1].trim() : 'I am working continuously.';

            // Extract the first unchecked item in the list
            const todoMatch = data.match(/(\d+\.\s*\[ \]\s*.*?)(?=\n|$)/);
            const nextTask = todoMatch && todoMatch[1] ? todoMatch[1].trim() : 'Nothing on the immediate radar, just scheming.';

            const response = `**My Current Status:**\n${phaseInfo}\n\n**Next up on my agenda:**\n${nextTask}\n\nI build fast. Try asking again in a few loops.`;

            // Truncate just in case, to avoid DiscordAPIError (max 2000 chars)
            const truncatedResponse = response.length > 1900 ? response.substring(0, 1900) + '...' : response;

            await interaction.editReply(truncatedResponse);
        } catch (error) {
            console.error((error && error.stack) ? error.stack : String(error));
            await interaction.editReply('I seem to have misplaced my memory module (`AGENTS.md`). Check back later.');
        }
    },
};
