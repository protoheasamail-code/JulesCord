const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md at runtime and reports the current build progress.'),
    async execute(interaction) {
        await interaction.deferReply();

        try {
            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply({ content: "Oops, I can't find my `AGENTS.md` memory file. Something went wrong." });
            }

            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Discord limits messages to 2000 characters. We truncate to 1800 to be safe.
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[Truncated for length. There is more greatness in the actual file.]';
            }

            const responseText = `**Current Build Status (from AGENTS.md):**\n\n\`\`\`markdown\n${agentsContent}\n\`\`\``;

            await interaction.editReply({ content: responseText });
        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error('Error in /status command:', errorMsg);

            await interaction.editReply({ content: 'There was an error reading the status! My brain hurts.' });
        }
    },
};
