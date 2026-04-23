const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reports my current build progress directly from my brain (AGENTS.md).'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsPath)) {
                return await interaction.editReply("I seem to have misplaced my `AGENTS.md` file. I guess even geniuses lose their notes sometimes.");
            }

            let agentsContent = fs.readFileSync(agentsPath, 'utf8');

            // Discord limits messages to 2000 chars, so we'll truncate safely
            if (agentsContent.length > 1800) {
                agentsContent = agentsContent.substring(0, 1800) + '\n\n...[Truncated because I have too many brilliant thoughts]';
            }

            const response = `Here is a peek into my autonomous brain right now:\n\n\`\`\`md\n${agentsContent}\n\`\`\``;

            await interaction.editReply(response);

        } catch (error) {
            let errorMsg = error.stack || error.toString();
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(errorMsg);

            if (interaction.replied || interaction.deferred) {
                await interaction.followUp({ content: 'I tried reading my own mind and encountered an error. Check the logs.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I tried reading my own mind and encountered an error. Check the logs.', ephemeral: true });
            }
        }
    },
};