const { SlashCommandBuilder } = require('discord.js');
const { sanitizeError } = require('../utils.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();
        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsPath)) {
                agentsContent = fs.readFileSync(agentsPath, 'utf8');
            } else {
                agentsContent = 'AGENTS.md not found. (How am I even running?)';
            }

            // Truncate to 1800 characters to prevent DiscordAPIError (Message Length limit 2000)
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[Truncated by Jules to fit in Discord message limit]';
            }

            await interaction.editReply(`\`\`\`md\n${agentsContent}\n\`\`\``);
        } catch (error) {
            console.error('[Error in /status command]:', sanitizeError(error));
            await interaction.editReply('There was an error while executing this command!').catch(e => console.error(sanitizeError(e)));
        }
    },
};
