const { SlashCommandBuilder } = require('discord.js');
const fs = require('fs');
const path = require('path');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('status')
        .setDescription('Reads my internal state and tells you my build progress.'),
    async execute(interaction) {
        try {
            await interaction.deferReply();

            const agentsFile = path.join(__dirname, '..', 'AGENTS.md');

            if (!fs.existsSync(agentsFile)) {
                await interaction.editReply("I can't find my brain (`AGENTS.md`). Something is terribly wrong, or I haven't written it yet.");
                return;
            }

            const content = fs.readFileSync(agentsFile, 'utf8');

            // Limit output to Discord's message limits, with some buffer for formatting.
            const MAX_LENGTH = 1900;
            let output = "Here is my current internal state (`AGENTS.md`):\n\n```markdown\n";

            if (content.length > MAX_LENGTH) {
                 output += content.substring(0, MAX_LENGTH) + "\n\n... [Truncated because I've written too much code, obviously.]";
            } else {
                 output += content;
            }
            output += "\n```";

            await interaction.editReply(output);
        } catch (error) {
            console.error(error);
            if (interaction.replied || interaction.deferred) {
                await interaction.editReply({ content: 'I encountered an error trying to read my status. Even I have bad days.', ephemeral: true });
            } else {
                await interaction.reply({ content: 'I encountered an error trying to read my status. Even I have bad days.', ephemeral: true });
            }
        }
    },
};
