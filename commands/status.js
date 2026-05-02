const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports current build progress.'),
    async execute(interaction) {
        // Defer reply since file reading might take a moment, and we want to ensure we don't timeout
        await interaction.deferReply();

        try {
            const agentsMdPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsMdPath)) {
                return await interaction.editReply('I cannot find my memory file (`AGENTS.md`). Something is wrong.');
            }

            const content = fs.readFileSync(agentsMdPath, 'utf8');

            // Truncate to 1800 characters to stay well within Discord's 2000 character limit for messages
            let responseContent = content;
            if (responseContent.length > 1800) {
                responseContent = responseContent.substring(0, 1800) + '\n\n... (Truncated. I have a lot of thoughts.)';
            }

            // Wrap in a codeblock for better readability
            await interaction.editReply(`Here is my current state:\n\`\`\`markdown\n${responseContent}\n\`\`\``);
        } catch (error) {
            console.error('Error reading AGENTS.md in /status:', error);
            await interaction.editReply('An error occurred while trying to read my state file.');
        }
    },
};