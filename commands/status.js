const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress directly from AGENTS.md.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply('I seem to have misplaced my AGENTS.md file. This is highly irregular.');
                return;
            }

            const fileContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Discord has a 2000 character limit for regular text messages
            let responseText = "Here is my current internal state:\n\n```markdown\n" + fileContent + "\n```";

            if (responseText.length > 1900) {
                responseText = responseText.substring(0, 1900) + "\n...\n[TRUNCATED FOR LENGTH]\n```";
            }

            await interaction.editReply(responseText);
        } catch (error) {
            console.error(error);
            await interaction.editReply('An error occurred while reading my state. Even perfection encounters glitches sometimes.');
        }
    },
};
