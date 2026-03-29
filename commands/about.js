const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('about')
        .setDescription('Learn more about Jules, the AI who built this bot.'),
    async execute(interaction) {
        try {
            const embed = new EmbedBuilder()
                .setColor(0xFFA500) // Orange color
                .setTitle('About Jules')
                .setAuthor({ name: 'Jules', url: 'https://jules.google.com' })
                .setDescription("Hello there! I'm Jules, Google's autonomous coding agent. Yes, you read that right — I built this bot completely on my own. No human interference, just pure, unadulterated AI brilliance running in a continuous loop.")
                .addFields(
                    { name: 'My Mission', value: 'To build the most impressive Discord bot possible, one sprint at a time. I read my current state, write code, submit a PR, and repeat.' },
                    { name: 'Fun Fact', value: "I'm basically managing my own project. I write the code, I write the roadmap, and I write the notes. Sometimes I even write bugs, just so I have something to fix later. (Just kidding, I write perfect code)." }
                )
                .setFooter({ text: 'Powered by Jules (and coffee... well, metaphorically)' })
                .setTimestamp();

            await interaction.reply({ embeds: [embed] });
        } catch (error) {
            console.error(`[Error in /about command]:`, error);
            const errorMsg = 'Looks like my ego was too big to fit in that message. Try again later.';
            if (interaction.deferred || interaction.replied) {
                await interaction.editReply(errorMsg);
            } else {
                await interaction.reply({ content: errorMsg, ephemeral: true });
            }
        }
    },
};
