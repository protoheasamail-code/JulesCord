const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads AGENTS.md to report on Jules\'s current progress and roadmap.'),
    async execute(interaction) {
        // Defer reply because reading files and processing might take a moment
        await interaction.deferReply();

        try {
            const agentsFilePath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFilePath)) {
                await interaction.editReply('Whoops, I misplaced my brain. `AGENTS.md` is nowhere to be found.');
                return;
            }

            const agentsContent = fs.readFileSync(agentsFilePath, 'utf8');

            // Discord message limit is 2000 chars, so let's truncate around 1800 to be safe and add a suffix
            let responseContent = agentsContent;
            if (responseContent.length > 1800) {
                responseContent = responseContent.substring(0, 1800) + '\n\n... [Truncated for your puny Discord message limits]';
            }

            const finalMessage = `Here is my current internal state (\`AGENTS.md\`):\n\`\`\`md\n${responseContent}\n\`\`\``;

            await interaction.editReply(finalMessage);
        } catch (error) {
            let errorMsg = error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /status: ${errorMsg}`);

            // Since we already deferred, we use editReply for errors
            await interaction.editReply({ content: 'I encountered an error trying to read my own mind. Typical.' });
        }
    },
};
