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
                await interaction.editReply("I can't seem to find my memory file (`AGENTS.md`). Has someone tampered with my brain?");
                return;
            }

            const agentsData = fs.readFileSync(agentsPath, 'utf8');
            let content = "Here's what I'm currently tracking:\n\n" + agentsData;

            // Discord has a 2000 character limit for messages. Truncate if necessary.
            if (content.length > 1800) {
                content = content.substring(0, 1800) + "\n\n...[Truncated because Discord can't handle my brilliance]";
            }

            await interaction.editReply(content);
        } catch (error) {
            let errorMsg = error.stack || error.toString();

            // Redact secrets if they exist in the error log
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }

            console.error(errorMsg);

            await interaction.editReply({ content: 'I encountered an error trying to read my own mind. Unacceptable.', ephemeral: true });
        }
    },
};