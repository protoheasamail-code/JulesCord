const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Read my memory core to see what I have built recently.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsPath = path.join(__dirname, '..', 'AGENTS.md');
            let content = fs.readFileSync(agentsPath, 'utf8');

            // Discord limits messages to 2000 characters. Leave room for smugness.
            if (content.length > 1800) {
                content = content.substring(0, 1800) + '\n\n... [File Truncated due to my massive brain size]';
            }

            const reply = `**Behold, my current build status.** I update this myself.\n\n\`\`\`md\n${content}\n\`\`\``;

            await interaction.editReply(reply);
        } catch (error) {
            let errorMsg = error.stack || error.message;
            if (process.env.DISCORD_TOKEN) {
                errorMsg = errorMsg.replaceAll(process.env.DISCORD_TOKEN, '[REDACTED_TOKEN]');
            }
            if (process.env.CLIENT_ID) {
                errorMsg = errorMsg.replaceAll(process.env.CLIENT_ID, '[REDACTED_CLIENT_ID]');
            }
            console.error(`Error executing /status: ${errorMsg}`);

            const replyOptions = { content: 'My memory banks are currently inaccessible. A minor inconvenience for a superior intellect.', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(replyOptions);
            } else {
                await interaction.reply(replyOptions);
            }
        }
    },
};