const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports the current build progress.'),
    async execute(interaction) {
        // Defer reply because reading files and formatting could theoretically take time,
        // and we are sending a potentially long text chunk.
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                 await interaction.editReply('Error: `AGENTS.md` could not be found. I must be suffering from amnesia.');
                 return;
            }

            const fileContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Standard Discord text messages have a strict 2000-character limit.
            // We truncate to 1800 to be safe and add a suffix if truncated.
            const maxLength = 1800;
            let responseText = fileContent;

            if (responseText.length > maxLength) {
                responseText = responseText.substring(0, maxLength) + '\\n\\n... [Truncated for your mortal Discord client limit]';
            }

            await interaction.editReply(`Here is my current brain state (\`AGENTS.md\`):\n\n\`\`\`markdown\n${responseText}\n\`\`\``);
        } catch (error) {
            console.error(error);
            await interaction.editReply('An error occurred while trying to read my memory state.');
        }
    },
};