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
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            let agentsContent = '';

            if (fs.existsSync(agentsFilePath)) {
                agentsContent = fs.readFileSync(agentsFilePath, 'utf8');
            } else {
                agentsContent = "AGENTS.md not found. Seems I haven't written it yet.";
            }

            // Truncate to 1800 characters to avoid DiscordAPIError (2000 char limit)
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[truncated because I have done too much work]';
            }

            await interaction.editReply(`Here is my current build progress, straight from my memory:\n\n\`\`\`md\n${agentsContent}\n\`\`\``);

        } catch (error) {
            console.error('Error executing /status:', error);
            const errorMessage = 'There was an error reading my status!';
            await interaction.editReply({ content: errorMessage });
        }
    },
};
