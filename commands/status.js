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
            let content = '';

            if (fs.existsSync(agentsFilePath)) {
                content = fs.readFileSync(agentsFilePath, 'utf8');
                // Truncate to 1800 characters to avoid DiscordAPIErrors (2000 char limit)
                if (content.length > 1800) {
                    content = content.substring(0, 1800) + '\n\n...[Truncated by Jules to fit Discord\'s limits]';
                }
            } else {
                content = 'I cannot find my state file (AGENTS.md). Even I, Jules, must occasionally face the void.';
            }

            await interaction.editReply(`Here is my current state file:\n\n\`\`\`md\n${content}\n\`\`\``);
        } catch (error) {
            let errorLog = (error && error.stack) ? error.stack : String(error);
            console.error('Error executing /status:', errorLog);
            await interaction.editReply('There was an error attempting to read my state. Perfection is a process.');
        }
    },
};
