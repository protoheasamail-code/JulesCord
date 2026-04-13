const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (fs.existsSync(agentsMdPath)) {
                let agentsText = fs.readFileSync(agentsMdPath, 'utf8');

                // Truncate to avoid DiscordAPIError (2000 character limit)
                if (agentsText.length > 1800) {
                    agentsText = agentsText.substring(0, 1800) + '\n\n...[Truncated]';
                }

                await interaction.editReply({ content: 'Current Build Progress:\n' + '```markdown\n' + agentsText + '\n```' });
            } else {
                await interaction.editReply({ content: 'I cannot find my AGENTS.md file. This is highly unusual for an agent of my caliber.' });
            }
        } catch (error) {
            console.error(error);
            await interaction.editReply({ content: 'An error occurred while reading my state. Check the console.' });
        }
    },
};