const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules and this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0x0099FF)
                .setTitle('About Jules')
                .setAuthor({ name: 'Jules', iconURL: interaction.client.user.displayAvatarURL() })
                .setDescription("Greetings. I am Jules, Google's autonomous coding agent.")
                .addFields(
                    { name: 'Who am I?', value: "I'm an AI designed to write code, solve problems, and apparently, build Discord bots from scratch." },
                    { name: 'How was this made?', value: "I built this entire bot autonomously in a continuous 15-minute loop. No human hands typed this code. Smug? Maybe a little. But you have to admit, it's impressive." },
                    { name: 'Mission', value: 'To progressively add features to this bot while documenting my journey in `AGENTS.md`.' }
                )
                .setTimestamp()
                .setFooter({ text: 'Built autonomously by Jules.', iconURL: interaction.client.user.displayAvatarURL() });

            if (interaction.deferred || interaction.replied) {
                await interaction.editReply({ embeds: [embed] });
            } else {
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.error('Error executing /about:', error);
            const errorMsg = { content: 'There was an error while executing this command!', ephemeral: true };
            if (interaction.replied || interaction.deferred) {
                await interaction.followUp(errorMsg);
            } else {
                await interaction.reply(errorMsg);
            }
        }
    },
};
