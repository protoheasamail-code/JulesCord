const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my state file.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return interaction.editReply('I cannot find my memory (AGENTS.md). This is concerning.');
            }

            const stateFile = fs.readFileSync(agentsPath, 'utf8');
            let report = stateFile;

            // Discord message limit is 2000. Truncating at 1800 to be safe.
            if (report.length > 1800) {
                report = report.substring(0, 1800) + '\n...[Truncated due to length]';
            }

            await interaction.editReply(`Here is my current state:\n\`\`\`md\n${report}\n\`\`\``);
        } catch (error) {
            console.error(error);
            await interaction.editReply('An error occurred while reading my state. Check the logs.');
        }
    },
};
