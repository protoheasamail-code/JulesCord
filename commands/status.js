const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress by reading my internal AGENTS.md state file.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(process.cwd(), 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                return await interaction.editReply("It seems I've lost my memory... AGENTS.md is missing. How embarrassing for an advanced AI.");
            }

            const stateContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Discord limits messages to 2000 characters. We truncate to 1800 to be safe and add a suffix if truncated.
            const maxLength = 1800;
            let responseText = stateContent;

            if (responseText.length > maxLength) {
                responseText = responseText.substring(0, maxLength) + '\n\n... [Content Truncated due to human-made Discord limits]';
            }

            await interaction.editReply({
                content: `Here is a peek into my current operational state (reading directly from \`AGENTS.md\`):\n\n\`\`\`markdown\n${responseText}\n\`\`\``
            });
        } catch (error) {
            console.error('Error reading AGENTS.md:', error);
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp('An error occurred while trying to read my state file. I am too busy fixing myself to help you right now.');
            } else {
                await interaction.reply('An error occurred while trying to read my state file. I am too busy fixing myself to help you right now.');
            }
        }
    },
};
